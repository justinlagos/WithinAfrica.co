"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolkitService = void 0;
const common_1 = require("@nestjs/common");
const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");
const user_repository_1 = require("../../auth/repository/user.repository");
const email_service_1 = require("../../../shared/email.service");
const saved_toolkit_repository_1 = require("../repository/saved-toolkit-repository");
const toolkit_repository_1 = require("../repository/toolkit.repository");
const african_countries_1 = require("../../../libs/common/countries/african-countries");
const toolkit_data_populator_service_1 = require("./toolkit-data-populator.service");
let ToolkitService = class ToolkitService {
    constructor() {
        this.logoPath = path.join(process.cwd(), 'src/assets/withinafricalogo.png');
        this.flagsDir = path.join(process.cwd(), 'assets/flags');
        this.colors = {
            primary: '#026626',
            primaryDark: '#388E3C',
            primaryLight: '#66BB6A',
            white: '#FFFFFF',
            black: '#000000',
            textPrimary: '#212121',
            textSecondary: '#757575',
            textLight: '#9E9E9E',
            background: '#F5F5F5',
            border: '#E0E0E0',
        };
        this.fonts = {
            regular: 'Helvetica',
            bold: 'Helvetica-Bold',
            italic: 'Helvetica-Oblique',
            boldItalic: 'Helvetica-BoldOblique',
        };
        this.testAssets();
    }
    getAccentColor() {
        const accentColors = [
            '#FFD54F',
            '#FFF176',
            '#81C784',
            '#4FC3F7',
            '#FFB74D',
            '#A1C181',
        ];
        return accentColors[Math.floor(Math.random() * accentColors.length)];
    }
    testAssets() {
        const logoExists = fs.existsSync(this.logoPath);
        const flagsDirExists = fs.existsSync(this.flagsDir);
        const flagCount = flagsDirExists
            ? fs.readdirSync(this.flagsDir).filter((f) => f.endsWith('.png')).length
            : 0;
        console.log('🏁 WithinAfrica Assets Status:');
        console.log(`   Logo: ${logoExists ? '✅' : '❌'} (${this.logoPath})`);
        console.log(`   Flags Directory: ${flagsDirExists ? '✅' : '❌'} (${this.flagsDir})`);
        console.log(`   Flag Files: ${flagCount} available`);
        if (!logoExists) {
            console.log('💡 Place withinafrica-logo.png in assets/images/');
        }
        if (flagCount === 0) {
            console.log('💡 Run: node scripts/generate-flags.js to download flag images');
        }
    }
    getCountryCode(countryName) {
        const country = (0, african_countries_1.findCountryByName)(countryName);
        if (country) {
            return country.alpha2.toLowerCase();
        }
        return countryName.substring(0, 2).toLowerCase();
    }
    getFlagPath(countryName) {
        const countryCode = this.getCountryCode(countryName);
        const flagPath = path.join(this.flagsDir, `${countryCode}.png`);
        if (fs.existsSync(flagPath)) {
            return flagPath;
        }
        return null;
    }
    async fetchFlagOnline(countryCode) {
        try {
            const response = await fetch(`https://flagcdn.com/w80/${countryCode}.png`);
            if (response.ok) {
                const arrayBuffer = await response.arrayBuffer();
                return Buffer.from(arrayBuffer);
            }
        }
        catch (error) {
            console.warn('Online flag fetch failed:', error);
        }
        return null;
    }
    addLogo(doc, x, y, color, logoWidth = 120, logoHeight = 40) {
        try {
            if (fs.existsSync(this.logoPath)) {
                doc.image(this.logoPath, x, y, {
                    width: logoWidth,
                    height: logoHeight,
                    fit: [logoWidth, logoHeight],
                });
                console.log('Logo loaded successfully from:', this.logoPath);
            }
            else {
                this.addTextLogo(doc, x, y, color, logoWidth, logoHeight);
                console.warn('Logo file not found, using text fallback:', this.logoPath);
            }
        }
        catch (error) {
            console.log('Logo loading failed, using text fallback:', error);
            this.addTextLogo(doc, x, y, color, logoWidth, logoHeight);
        }
    }
    addTextLogo(doc, x, y, color, logoWidth = 120, logoHeight = 40) {
        const fontSize = Math.min(logoWidth / 8, logoHeight / 3);
        doc
            .fillColor(color)
            .fontSize(fontSize)
            .font(this.fonts.bold)
            .text('WITHIN', x, y);
        doc
            .fontSize(fontSize)
            .font(this.fonts.bold)
            .text('AFRICA', x, y + fontSize + 2);
        const circleSize = fontSize / 3;
        doc.circle(x - circleSize - 5, y + logoHeight / 2, circleSize).fill(color);
    }
    async addFlag(doc, x, y, country, width = 30, height = 20) {
        try {
            const localFlagPath = this.getFlagPath(country);
            if (localFlagPath) {
                doc.image(localFlagPath, x, y, { width, height, fit: [width, height] });
                return;
            }
            const countryCode = this.getCountryCode(country);
            const flagBuffer = await this.fetchFlagOnline(countryCode);
            if (flagBuffer) {
                doc.image(flagBuffer, x, y, { width, height, fit: [width, height] });
                return;
            }
            this.drawCountryCodeBadge(doc, countryCode.toUpperCase(), x, y, width, height);
        }
        catch (error) {
            console.warn('Flag loading failed:', error);
            const countryCode = this.getCountryCode(country);
            this.drawCountryCodeBadge(doc, countryCode.toUpperCase(), x, y, width, height);
        }
    }
    drawCountryCodeBadge(doc, countryCode, x, y, width, height) {
        doc
            .rect(x, y, width, height)
            .fill(this.colors.white)
            .stroke(this.colors.primary)
            .lineWidth(1);
        const fontSize = Math.min(width / 3, height / 2);
        doc
            .fillColor(this.colors.primary)
            .fontSize(fontSize)
            .font(this.fonts.bold)
            .text(countryCode, x + 2, y + (height - fontSize) / 2, {
            width: width - 4,
            align: 'center',
        });
    }
    async generateToolkitPDF(country, countryCode, res) {
        let toolkit = await this.toolkitRepository.findOne({
            where: { country, isActive: true },
        });
        if (!toolkit) {
            console.log(`Toolkit for ${country} not found. Generating new toolkit...`);
            toolkit = await this.toolkitDataPopulator.populateCountryToolkit(countryCode, country);
            console.log(`Toolkit for ${country} generated successfully`);
        }
        const doc = new PDFDocument({
            margin: 0,
            size: 'A4',
            info: {
                Title: `${toolkit.country} Travel Toolkit`,
                Author: 'WithinAfrica',
                Subject: `Complete travel guide for ${toolkit.country}`,
                Keywords: 'travel, visa, immigration, toolkit, guide, africa',
                Creator: 'WithinAfrica Travel Toolkit Generator',
            },
        });
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=${country.toLowerCase().replace(/\s+/g, '_')}_travel_toolkit.pdf`);
        doc.pipe(res);
        await this.addCoverPage(doc, toolkit);
        await this.addTableOfContents(doc, toolkit);
        await this.addSections(doc, toolkit);
        await this.addTravelConfidentlyPage(doc, toolkit);
        doc.end();
        return res;
    }
    async emailToolkit(country, countryCode, emailDto) {
        const user = await this.userRepository.findOne({
            where: { email: emailDto.email },
            relations: ['savedToolkit'],
        });
        if (!user) {
            throw new common_1.NotFoundException(`User with email ${emailDto.email} not found`);
        }
        let toolkit = await this.toolkitRepository.findOne({
            where: { country, isActive: true },
        });
        if (!toolkit) {
            console.log(`Toolkit for ${country} not found. Generating new toolkit...`);
            toolkit = await this.toolkitDataPopulator.populateCountryToolkit(countryCode, country);
            if (!toolkit.id) {
                toolkit = await this.toolkitRepository.save(toolkit);
            }
            console.log(`Toolkit for ${country} generated successfully with ID: ${toolkit.id}`);
        }
        const existingToolkit = user.savedToolkit?.find((savedToolkit) => savedToolkit.country === country);
        if (!existingToolkit && toolkit.id) {
            const savedToolkit = this.savedToolkitRepository.create({
                country,
                userId: user.id,
                toolkitId: toolkit.id,
                savedAt: new Date(),
            });
            await this.savedToolkitRepository.save(savedToolkit);
        }
        const pdfBuffer = await this.generateToolkitBuffer(toolkit);
        await this.emailService.sendToolKitEMail({
            to: emailDto.email,
            subject: `${toolkit.country} Travel Toolkit - Complete Guide`,
            text: `Your comprehensive travel guide for ${toolkit.country} is attached. Safe travels!`,
            attachments: [
                {
                    filename: `${country.toLowerCase().replace(/\s+/g, '_')}_travel_toolkit.pdf`,
                    content: pdfBuffer,
                    contentType: 'application/pdf',
                },
            ],
        });
        return {
            success: true,
            message: existingToolkit
                ? 'Travel toolkit sent successfully'
                : 'Travel toolkit sent and saved to your profile',
        };
    }
    async addCoverPage(doc, toolkit) {
        const coverGradient = doc.linearGradient(0, 0, 0, doc.page.height);
        coverGradient
            .stop(0, this.colors.primary)
            .stop(0.3, this.colors.primaryDark)
            .stop(0.7, this.colors.primaryDark)
            .stop(1, '#1B5E20');
        doc.rect(0, 0, doc.page.width, doc.page.height).fill(coverGradient);
        this.addLogo(doc, 50, 80, this.colors.white, 130, 45);
        await this.addFlag(doc, doc.page.width - 90, 80, toolkit.country, 35, 22);
        const titleY = 280;
        doc
            .fillColor('rgba(0,0,0,0.3)')
            .fontSize(44)
            .font(this.fonts.bold)
            .text(toolkit.country.toUpperCase(), 2, titleY + 2, {
            align: 'center',
            width: doc.page.width,
        });
        doc
            .fillColor(this.colors.white)
            .fontSize(44)
            .font(this.fonts.bold)
            .text(toolkit.country.toUpperCase(), 0, titleY, {
            align: 'center',
            width: doc.page.width,
        });
        doc
            .fillColor('#8BC34A')
            .fontSize(32)
            .font(this.fonts.regular)
            .text('TRAVEL TOOLKIT', 0, titleY + 60, {
            align: 'center',
            width: doc.page.width,
        });
        const lineY = titleY + 115;
        const lineGradient = doc.linearGradient(doc.page.width / 2 - 50, lineY, doc.page.width / 2 + 50, lineY);
        doc
            .moveTo(doc.page.width / 2 - 50, lineY)
            .lineTo(doc.page.width / 2 + 50, lineY)
            .lineWidth(3)
            .stroke(lineGradient);
        const contentAreaY = 450;
        const contentAreaHeight = doc.page.height - contentAreaY;
        const contentGradient = doc.linearGradient(0, contentAreaY, 0, doc.page.height);
        contentGradient.stop(0, this.colors.white).stop(1, '#FAFAFA');
        doc
            .rect(0, contentAreaY, doc.page.width, contentAreaHeight)
            .fill(contentGradient);
        doc
            .fillColor(this.colors.textPrimary)
            .fontSize(20)
            .font(this.fonts.bold)
            .text(`Essential Travel Information for`, 50, contentAreaY + 40, {
            align: 'center',
            width: doc.page.width - 100,
        });
        doc
            .fontSize(24)
            .font(this.fonts.bold)
            .text(toolkit.country, 50, contentAreaY + 70, {
            align: 'center',
            width: doc.page.width - 100,
        });
        const description = `This guide provides key travel insights including visa policies, customs regulations, safety advisories, cultural etiquette, and other practical information for visitors to ${toolkit.country}.`;
        doc
            .fillColor(this.colors.textSecondary)
            .fontSize(12)
            .font(this.fonts.regular)
            .text(description, 50, contentAreaY + 120, {
            align: 'center',
            width: doc.page.width - 100,
            lineGap: 4,
        });
        const footerY = doc.page.height - 100;
        doc
            .moveTo(50, footerY)
            .lineTo(doc.page.width - 50, footerY)
            .lineWidth(1)
            .stroke(this.colors.border);
        const currentDate = new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
        doc
            .fillColor(this.colors.textLight)
            .fontSize(10)
            .font(this.fonts.regular)
            .text(`Document Downloaded: ${currentDate}`, 50, footerY + 10);
        const notice = `This guide reflects the most accurate information as of the date listed. Content is sourced via WithinAfrica.co using official government channels and trusted global APIs. Information may change without notice. Always verify details with the relevant embassy or authority before traveling.`;
        doc.fontSize(8).text(notice, 50, footerY + 25, {
            width: doc.page.width - 100,
            lineGap: 2,
        });
        doc
            .fontSize(10)
            .font(this.fonts.bold)
            .text('www.withinafrica.co', 0, footerY + 55, {
            align: 'center',
            width: doc.page.width,
        });
        doc.addPage();
    }
    async addTableOfContents(doc, toolkit) {
        await this.addPageHeader(doc, toolkit.country);
        doc
            .fillColor(this.colors.primary)
            .fontSize(32)
            .font(this.fonts.bold)
            .text('Table of Contents', 50, 120);
        let yPosition = 180;
        const sortedSections = [...toolkit.sections].sort((a, b) => a.order - b.order);
        sortedSections.forEach((section, index) => {
            const sectionNumber = String(index + 1).padStart(2, '0');
            const pageNumber = index + 3;
            doc
                .fillColor(this.colors.textLight)
                .fontSize(24)
                .font(this.fonts.bold)
                .text(sectionNumber, 50, yPosition);
            doc
                .fillColor(this.colors.primary)
                .fontSize(16)
                .font(this.fonts.bold)
                .text(section.title, 100, yPosition + 5);
            if (section.description && section.description.length < 80) {
                doc
                    .fillColor(this.colors.textSecondary)
                    .fontSize(12)
                    .font(this.fonts.regular)
                    .text(section.description, 100, yPosition + 25);
            }
            const titleWidth = 100 + doc.widthOfString(section.title);
            const dotsStartX = titleWidth + 20;
            const dotsEndX = doc.page.width - 100;
            const dotCount = Math.floor((dotsEndX - dotsStartX) / 8);
            doc
                .fillColor(this.colors.textLight)
                .fontSize(12)
                .text('·'.repeat(dotCount), dotsStartX, yPosition + 5);
            doc
                .fillColor(this.colors.textPrimary)
                .fontSize(16)
                .font(this.fonts.bold)
                .text(pageNumber.toString(), doc.page.width - 70, yPosition + 5);
            yPosition += 50;
        });
        this.addPageFooter(doc);
        doc.addPage();
    }
    async addSections(doc, toolkit) {
        const sortedSections = [...toolkit.sections].sort((a, b) => a.order - b.order);
        for (const [sectionIndex, section] of sortedSections.entries()) {
            await this.addPageHeader(doc, toolkit.country);
            this.addSectionHeader(doc, section, sectionIndex + 1);
            const yPosition = 200;
            doc.y = yPosition;
            if (section.description) {
                doc
                    .fillColor(this.colors.textSecondary)
                    .fontSize(14)
                    .font(this.fonts.regular)
                    .text(section.description, 50, doc.y, {
                    width: doc.page.width - 100,
                    lineGap: 4,
                });
                doc.moveDown(1);
            }
            const sortedItems = [...section.items].sort((a, b) => a.order - b.order);
            for (const [itemIndex, item] of sortedItems.entries()) {
                await this.addSectionItem(doc, item, itemIndex === sortedItems.length - 1, toolkit);
            }
            this.addPageFooter(doc);
            if (sectionIndex < sortedSections.length - 1) {
                doc.addPage();
            }
        }
    }
    async addTravelConfidentlyPage(doc, toolkit) {
        doc.addPage();
        const finalGradient = doc.radialGradient(doc.page.width / 2, doc.page.height / 2, 0, doc.page.width / 2, doc.page.height / 2, doc.page.width);
        finalGradient
            .stop(0, this.colors.primaryLight)
            .stop(0.5, this.colors.primary)
            .stop(1, this.colors.primaryDark);
        doc.rect(0, 0, doc.page.width, doc.page.height).fill(finalGradient);
        this.addLogo(doc, doc.page.width / 2 - 100, 100, this.colors.white, 200, 60);
        const headingY = 250;
        doc
            .fillColor(this.colors.white)
            .fontSize(36)
            .font(this.fonts.regular)
            .text('Travel Confidently with', 0, headingY, {
            align: 'center',
            width: doc.page.width,
        });
        doc
            .fontSize(42)
            .font(this.fonts.bold)
            .text('WithinAfrica', 0, headingY + 50, {
            align: 'center',
            width: doc.page.width,
        });
        const description = `From visa insights to local tips, WithinAfrica.co helps you navigate Africa with ease. Trusted data. Smart tools. Seamless planning.`;
        doc
            .fontSize(16)
            .font(this.fonts.regular)
            .text(description, 80, headingY + 120, {
            align: 'center',
            width: doc.page.width - 160,
            lineGap: 6,
        });
        doc
            .fontSize(18)
            .font(this.fonts.regular)
            .text('Explore more at', 0, doc.page.height - 120, {
            align: 'center',
            width: doc.page.width,
        });
        doc
            .fontSize(20)
            .font(this.fonts.bold)
            .text('www.withinafrica.co', 0, doc.page.height - 90, {
            align: 'center',
            width: doc.page.width,
        });
    }
    async addPageHeader(doc, country) {
        const headerGradient = this.createVerticalGradient(doc, 0, 0, doc.page.width, 80);
        doc.rect(0, 0, doc.page.width, 80).fill(headerGradient);
        this.addLogo(doc, 30, 25, this.colors.white, 100, 30);
        doc
            .fillColor(this.colors.white)
            .fontSize(14)
            .font(this.fonts.bold)
            .text(country, doc.page.width - 120, 35);
        await this.addFlag(doc, doc.page.width - 45, 30, country, 25, 15);
    }
    addSectionHeader(doc, section, sectionNumber) {
        const headerY = 100;
        const sectionNumberFormatted = String(sectionNumber).padStart(2, '0');
        doc
            .fillColor(this.colors.textLight)
            .fontSize(48)
            .font(this.fonts.bold)
            .text(sectionNumberFormatted, 50, headerY);
        doc
            .fillColor(this.colors.primary)
            .fontSize(24)
            .font(this.fonts.bold)
            .text(section.title, 150, headerY + 10);
        if (section.description && section.description.length < 50) {
            doc
                .fillColor(this.colors.textSecondary)
                .fontSize(14)
                .font(this.fonts.regular)
                .text(section.description, 150, headerY + 40);
        }
    }
    async addSectionItem(doc, item, isLastItem, toolkit) {
        if (doc.y > doc.page.height - 120) {
            doc.addPage();
            await this.addPageHeader(doc, toolkit.country);
            doc.y = 120;
        }
        doc
            .fillColor(this.colors.textPrimary)
            .fontSize(16)
            .font(this.fonts.bold)
            .text(item.title, 50, doc.y);
        doc.moveDown(0.5);
        if (Array.isArray(item.content)) {
            for (const bullet of item.content) {
                if (doc.y > doc.page.height - 100) {
                    doc.addPage();
                    await this.addPageHeader(doc, toolkit.country);
                    doc.y = 120;
                }
                doc.circle(65, doc.y + 6, 2).fill(this.colors.primary);
                doc
                    .fillColor(this.colors.textPrimary)
                    .fontSize(12)
                    .font(this.fonts.regular)
                    .text(bullet, 80, doc.y, {
                    width: doc.page.width - 130,
                    lineGap: 3,
                });
                doc.moveDown(0.3);
            }
        }
        else {
            doc
                .fillColor(this.colors.textPrimary)
                .fontSize(12)
                .font(this.fonts.regular)
                .text(item.content, 50, doc.y, {
                width: doc.page.width - 100,
                align: 'justify',
                lineGap: 4,
            });
        }
        doc.moveDown(0.8);
        if (!isLastItem) {
            doc
                .moveTo(50, doc.y)
                .lineTo(doc.page.width - 50, doc.y)
                .lineWidth(0.5)
                .stroke(this.colors.border);
            doc.moveDown(0.8);
        }
    }
    addPageFooter(doc) {
        const footerY = doc.page.height - 50;
        doc
            .moveTo(50, footerY)
            .lineTo(doc.page.width - 50, footerY)
            .lineWidth(1)
            .stroke(this.colors.border);
        const currentDate = new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
        doc
            .fillColor(this.colors.textLight)
            .fontSize(8)
            .font(this.fonts.regular)
            .text(`Document Downloaded: ${currentDate}`, 50, footerY + 10);
        const disclaimer = `This guide reflects the most accurate information as of the date listed. Content is sourced via WithinAfrica.co using official government channels and trusted global APIs. Information may change without notice. Always verify details with the relevant embassy or authority before traveling.`;
        doc.fontSize(7).text(disclaimer, 50, footerY + 22, {
            width: doc.page.width - 100,
            align: 'center',
            lineGap: 1,
        });
        doc
            .fontSize(8)
            .font(this.fonts.bold)
            .text('www.withinafrica.co', 0, footerY + 40, {
            align: 'center',
            width: doc.page.width,
        });
    }
    async generateToolkitBuffer(toolkit) {
        return new Promise(async (resolve, reject) => {
            const chunks = [];
            const doc = new PDFDocument({
                margin: 0,
                size: 'A4',
                info: {
                    Title: `${toolkit.country} Travel Toolkit`,
                    Author: 'WithinAfrica',
                    Subject: `Complete travel guide for ${toolkit.country}`,
                    Keywords: 'travel, visa, immigration, toolkit, guide, africa',
                    Creator: 'WithinAfrica Travel Toolkit Generator',
                },
            });
            doc.on('data', (chunk) => chunks.push(chunk));
            doc.on('end', () => resolve(Buffer.concat(chunks)));
            doc.on('error', reject);
            try {
                await this.addCoverPage(doc, toolkit);
                await this.addTableOfContents(doc, toolkit);
                await this.addSections(doc, toolkit);
                await this.addTravelConfidentlyPage(doc, toolkit);
                doc.end();
            }
            catch (error) {
                reject(error);
            }
        });
    }
    createGradient(doc, x, y, width, height) {
        const gradient = doc.linearGradient(x, y, x + width, y);
        gradient
            .stop(0, this.colors.primary)
            .stop(0.5, this.colors.primaryDark)
            .stop(1, this.colors.primary);
        return gradient;
    }
    createVerticalGradient(doc, x, y, width, height) {
        const gradient = doc.linearGradient(x, y, x, y + height);
        gradient
            .stop(0, this.colors.primary)
            .stop(0.3, this.colors.primaryDark)
            .stop(0.7, this.colors.primaryDark)
            .stop(1, this.colors.primary);
        return gradient;
    }
};
exports.ToolkitService = ToolkitService;
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", toolkit_repository_1.ToolkitRepository)
], ToolkitService.prototype, "toolkitRepository", void 0);
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", email_service_1.EmailService)
], ToolkitService.prototype, "emailService", void 0);
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", user_repository_1.UserRepository)
], ToolkitService.prototype, "userRepository", void 0);
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", saved_toolkit_repository_1.SavedToolKitRepository)
], ToolkitService.prototype, "savedToolkitRepository", void 0);
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", toolkit_data_populator_service_1.ToolkitDataPopulator)
], ToolkitService.prototype, "toolkitDataPopulator", void 0);
exports.ToolkitService = ToolkitService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], ToolkitService);
//# sourceMappingURL=toolkit.service.js.map