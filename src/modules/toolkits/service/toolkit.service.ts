import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Response } from 'express';
import * as PDFDocument from 'pdfkit';
import * as fs from 'fs';
import * as path from 'path';
import { UserRepository } from 'src/modules/auth/repository/user.repository';
import { EmailService } from 'src/shared/email.service';
import { EmailToolkitDto } from '../dto/toolkit-email.dto';
import { CountryToolkit } from '../entity/toolkit.entity';
import { SavedToolKitRepository } from '../repository/saved-toolkit-repository';
import { ToolkitRepository } from '../repository/toolkit.repository';
import { ToolkitSection } from '../types/ToolKitSection';
import { findCountryByName } from 'src/libs/common/countries/african-countries';

@Injectable()
export class ToolkitService {
  constructor() {
    // Test assets on service initialization
    this.testAssets();
  }

  @Inject()
  private readonly toolkitRepository: ToolkitRepository;

  @Inject()
  private readonly emailService: EmailService;

  @Inject()
  private readonly userRepository: UserRepository;

  @Inject()
  private readonly savedToolkitRepository: SavedToolKitRepository;

  // Asset paths
  private readonly logoPath = path.join(
    process.cwd(),
    'src/assets/withinafricalogo.png',
  );
  private readonly flagsDir = path.join(process.cwd(), 'assets/flags');

  // Updated color scheme matching the template
  private readonly colors = {
    primary: '#026626', // Main green from template
    primaryDark: '#388E3C', // Darker green
    primaryLight: '#66BB6A', // Lighter green
    white: '#FFFFFF',
    black: '#000000',
    textPrimary: '#212121', // Dark text
    textSecondary: '#757575', // Gray text
    textLight: '#9E9E9E', // Light gray text
    background: '#F5F5F5', // Light background
    border: '#E0E0E0', // Border color
  };

  // Font definitions
  private readonly fonts = {
    regular: 'Helvetica',
    bold: 'Helvetica-Bold',
    italic: 'Helvetica-Oblique',
    boldItalic: 'Helvetica-BoldOblique',
  };

  // Test assets method
  private testAssets() {
    const logoExists = fs.existsSync(this.logoPath);
    const flagsDirExists = fs.existsSync(this.flagsDir);
    const flagCount = flagsDirExists
      ? fs.readdirSync(this.flagsDir).filter((f) => f.endsWith('.png')).length
      : 0;

    console.log('🏁 WithinAfrica Assets Status:');
    console.log(`   Logo: ${logoExists ? '✅' : '❌'} (${this.logoPath})`);
    console.log(
      `   Flags Directory: ${flagsDirExists ? '✅' : '❌'} (${this.flagsDir})`,
    );
    console.log(`   Flag Files: ${flagCount} available`);

    if (!logoExists) {
      console.log('💡 Place withinafrica-logo.png in assets/images/');
    }
    if (flagCount === 0) {
      console.log(
        '💡 Run: node scripts/generate-flags.js to download flag images',
      );
    }
  }

  // Get country code from country name using existing mapping
  private getCountryCode(countryName: string): string {
    const country = findCountryByName(countryName);
    if (country) {
      return country.alpha2.toLowerCase();
    }
    // Fallback to first 2 characters
    return countryName.substring(0, 2).toLowerCase();
  }

  // Get flag image path
  private getFlagPath(countryName: string): string | null {
    const countryCode = this.getCountryCode(countryName);
    const flagPath = path.join(this.flagsDir, `${countryCode}.png`);

    if (fs.existsSync(flagPath)) {
      return flagPath;
    }
    return null;
  }

  // Fetch flag online if local doesn't exist
  private async fetchFlagOnline(countryCode: string): Promise<Buffer | null> {
    try {
      const response = await fetch(
        `https://flagcdn.com/w80/${countryCode}.png`,
      );
      if (response.ok) {
        const arrayBuffer = await response.arrayBuffer();
        return Buffer.from(arrayBuffer);
      }
    } catch (error) {
      console.warn('Online flag fetch failed:', error);
    }
    return null;
  }

  // Add logo with PNG support
  private addLogo(
    doc: PDFKit.PDFDocument,
    x: number,
    y: number,
    color: string,
    logoWidth: number = 120,
    logoHeight: number = 40,
  ) {
    try {
      if (fs.existsSync(this.logoPath)) {
        doc.image(this.logoPath, x, y, {
          width: logoWidth,
          height: logoHeight,
          fit: [logoWidth, logoHeight],
        });
        console.log('Logo loaded successfully from:', this.logoPath);
      } else {
        this.addTextLogo(doc, x, y, color, logoWidth, logoHeight);
        console.warn(
          'Logo file not found, using text fallback:',
          this.logoPath,
        );
      }
    } catch (error) {
      console.log('Logo loading failed, using text fallback:', error);
      this.addTextLogo(doc, x, y, color, logoWidth, logoHeight);
    }
  }

  // Text logo fallback
  private addTextLogo(
    doc: PDFKit.PDFDocument,
    x: number,
    y: number,
    color: string,
    logoWidth: number = 120,
    logoHeight: number = 40,
  ) {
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

    // Simple Africa continent shape (circle)
    const circleSize = fontSize / 3;
    doc.circle(x - circleSize - 5, y + logoHeight / 2, circleSize).fill(color);
  }

  // Add flag image
  private async addFlag(
    doc: PDFKit.PDFDocument,
    x: number,
    y: number,
    country: string,
    width: number = 30,
    height: number = 20,
  ) {
    try {
      // Try local flag first
      const localFlagPath = this.getFlagPath(country);
      if (localFlagPath) {
        doc.image(localFlagPath, x, y, { width, height, fit: [width, height] });
        return;
      }

      // Try online fetch
      const countryCode = this.getCountryCode(country);
      const flagBuffer = await this.fetchFlagOnline(countryCode);
      if (flagBuffer) {
        doc.image(flagBuffer, x, y, { width, height, fit: [width, height] });
        return;
      }

      // Fallback to country code badge
      this.drawCountryCodeBadge(
        doc,
        countryCode.toUpperCase(),
        x,
        y,
        width,
        height,
      );
    } catch (error) {
      console.warn('Flag loading failed:', error);
      const countryCode = this.getCountryCode(country);
      this.drawCountryCodeBadge(
        doc,
        countryCode.toUpperCase(),
        x,
        y,
        width,
        height,
      );
    }
  }

  // Country code badge fallback
  private drawCountryCodeBadge(
    doc: PDFKit.PDFDocument,
    countryCode: string,
    x: number,
    y: number,
    width: number,
    height: number,
  ) {
    // Draw badge background
    doc
      .rect(x, y, width, height)
      .fill(this.colors.white)
      .stroke(this.colors.primary)
      .lineWidth(1);

    // Add country code text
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

  async generateToolkitPDF(country: string, res: Response) {
    const toolkit = await this.toolkitRepository.findOne({
      where: { country, isActive: true },
    });

    if (!toolkit) {
      throw new NotFoundException(
        `Toolkit for country code ${country} not found`,
      );
    }

    // Create PDF document
    const doc = new PDFDocument({
      margin: 0, // Remove margins for full control
      size: 'A4',
      info: {
        Title: `${toolkit.country} Travel Toolkit`,
        Author: 'WithinAfrica',
        Subject: `Complete travel guide for ${toolkit.country}`,
        Keywords: 'travel, visa, immigration, toolkit, guide, africa',
        Creator: 'WithinAfrica Travel Toolkit Generator',
      },
    });

    // Set response headers
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=${country.toLowerCase()}_travel_toolkit.pdf`,
    );

    // Pipe PDF to response
    doc.pipe(res);

    // Generate content
    await this.addCoverPage(doc, toolkit);
    await this.addTableOfContents(doc, toolkit);
    await this.addSections(doc, toolkit);
    await this.addTravelConfidentlyPage(doc, toolkit);

    // Finalize PDF
    doc.end();
    return res;
  }

  private async addCoverPage(doc: PDFKit.PDFDocument, toolkit: CountryToolkit) {
    // Full green background
    doc.rect(0, 0, doc.page.width, doc.page.height).fill(this.colors.primary);

    // WithinAfrica logo area (top left)
    this.addLogo(doc, 30, 30, this.colors.white, 150, 50);

    // Country flag (top right)
    await this.addFlag(doc, doc.page.width - 70, 30, toolkit.country, 40, 25);

    // Main title section (centered)
    const titleY = 200;

    // Country name
    doc
      .fillColor(this.colors.white)
      .fontSize(48)
      .font(this.fonts.bold)
      .text(toolkit.country.toUpperCase(), 0, titleY, {
        align: 'center',
        width: doc.page.width,
      });

    // "TRAVEL TOOLKIT" subtitle
    doc
      .fontSize(36)
      .font(this.fonts.regular)
      .text('TRAVEL TOOLKIT', 0, titleY + 70, {
        align: 'center',
        width: doc.page.width,
      });

    // Decorative line
    const lineY = titleY + 130;
    doc
      .moveTo(doc.page.width / 2 - 50, lineY)
      .lineTo(doc.page.width / 2 + 50, lineY)
      .lineWidth(3)
      .stroke(this.colors.white);

    // Content area (white section at bottom)
    const contentAreaY = 400;
    const contentAreaHeight = doc.page.height - contentAreaY;

    doc
      .rect(0, contentAreaY, doc.page.width, contentAreaHeight)
      .fill(this.colors.white);

    // Content area header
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

    // Description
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

    // Footer with download info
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

    // Important notice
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

  private async addTableOfContents(
    doc: PDFKit.PDFDocument,
    toolkit: CountryToolkit,
  ) {
    // Add header to all pages
    await this.addPageHeader(doc, toolkit.country);

    // Table of Contents title
    doc
      .fillColor(this.colors.primary)
      .fontSize(32)
      .font(this.fonts.bold)
      .text('Table of Contents', 50, 120);

    let yPosition = 180;
    const sortedSections = [...toolkit.sections].sort(
      (a, b) => a.order - b.order,
    );

    sortedSections.forEach((section, index) => {
      const sectionNumber = String(index + 1).padStart(2, '0');
      const pageNumber = index + 3; // Account for cover + TOC pages

      // Section number (gray)
      doc
        .fillColor(this.colors.textLight)
        .fontSize(24)
        .font(this.fonts.bold)
        .text(sectionNumber, 50, yPosition);

      // Section title (green)
      doc
        .fillColor(this.colors.primary)
        .fontSize(16)
        .font(this.fonts.bold)
        .text(section.title, 100, yPosition + 5);

      // Section description (if available and short)
      if (section.description && section.description.length < 80) {
        doc
          .fillColor(this.colors.textSecondary)
          .fontSize(12)
          .font(this.fonts.regular)
          .text(section.description, 100, yPosition + 25);
      }

      // Dotted line
      const titleWidth = 100 + doc.widthOfString(section.title);
      const dotsStartX = titleWidth + 20;
      const dotsEndX = doc.page.width - 100;
      const dotCount = Math.floor((dotsEndX - dotsStartX) / 8);

      doc
        .fillColor(this.colors.textLight)
        .fontSize(12)
        .text('·'.repeat(dotCount), dotsStartX, yPosition + 5);

      // Page number
      doc
        .fillColor(this.colors.textPrimary)
        .fontSize(16)
        .font(this.fonts.bold)
        .text(pageNumber.toString(), doc.page.width - 70, yPosition + 5);

      yPosition += 50;
    });

    // Add footer
    this.addPageFooter(doc, toolkit.country);

    doc.addPage();
  }

  private async addSections(doc: PDFKit.PDFDocument, toolkit: CountryToolkit) {
    const sortedSections = [...toolkit.sections].sort(
      (a, b) => a.order - b.order,
    );

    for (const [sectionIndex, section] of sortedSections.entries()) {
      // Add header to each section page
      await this.addPageHeader(doc, toolkit.country);

      // Section header
      this.addSectionHeader(doc, section, sectionIndex + 1);

      // Section content
      let yPosition = 200;
      doc.y = yPosition;

      // Section description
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

      // Section items
      const sortedItems = [...section.items].sort((a, b) => a.order - b.order);
      for (const [itemIndex, item] of sortedItems.entries()) {
        await this.addSectionItem(
          doc,
          item,
          itemIndex === sortedItems.length - 1,
          toolkit,
        );
      }

      // Add footer
      this.addPageFooter(doc, toolkit.country);

      // Add new page for next section (except for last section)
      if (sectionIndex < sortedSections.length - 1) {
        doc.addPage();
      }
    }
  }

  private async addTravelConfidentlyPage(
    doc: PDFKit.PDFDocument,
    toolkit: CountryToolkit,
  ) {
    doc.addPage();

    // Full green background
    doc.rect(0, 0, doc.page.width, doc.page.height).fill(this.colors.primary);

    // WithinAfrica logo (centered at top)
    this.addLogo(
      doc,
      doc.page.width / 2 - 100,
      100,
      this.colors.white,
      200,
      60,
    );

    // Main heading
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

    // Description
    const description = `From visa insights to local tips, WithinAfrica.co helps you navigate Africa with ease. Trusted data. Smart tools. Seamless planning.`;

    doc
      .fontSize(16)
      .font(this.fonts.regular)
      .text(description, 80, headingY + 120, {
        align: 'center',
        width: doc.page.width - 160,
        lineGap: 6,
      });

    // Website URL at bottom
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

  private async addPageHeader(doc: PDFKit.PDFDocument, country: string) {
    // Header background
    doc.rect(0, 0, doc.page.width, 80).fill(this.colors.primary);

    // WithinAfrica logo (left)
    this.addLogo(doc, 30, 25, this.colors.white, 100, 30);

    // Country name
    doc
      .fillColor(this.colors.white)
      .fontSize(14)
      .font(this.fonts.bold)
      .text(country, doc.page.width - 120, 35);

    // Country flag (right)
    await this.addFlag(doc, doc.page.width - 45, 30, country, 25, 15);
  }

  private addSectionHeader(
    doc: PDFKit.PDFDocument,
    section: ToolkitSection,
    sectionNumber: number,
  ) {
    const headerY = 100;
    const sectionNumberFormatted = String(sectionNumber).padStart(2, '0');

    // Section number (large, light)
    doc
      .fillColor(this.colors.textLight)
      .fontSize(48)
      .font(this.fonts.bold)
      .text(sectionNumberFormatted, 50, headerY);

    // Section title
    doc
      .fillColor(this.colors.primary)
      .fontSize(24)
      .font(this.fonts.bold)
      .text(section.title, 150, headerY + 10);

    // Subtitle
    if (section.description && section.description.length < 50) {
      doc
        .fillColor(this.colors.textSecondary)
        .fontSize(14)
        .font(this.fonts.regular)
        .text(section.description, 150, headerY + 40);
    }
  }

  private async addSectionItem(
    doc: PDFKit.PDFDocument,
    item: any,
    isLastItem: boolean,
    toolkit: CountryToolkit,
  ) {
    // Check if we need a new page
    if (doc.y > doc.page.height - 120) {
      doc.addPage();
      await this.addPageHeader(doc, toolkit.country);
      doc.y = 120;
    }

    // Item title
    doc
      .fillColor(this.colors.textPrimary)
      .fontSize(16)
      .font(this.fonts.bold)
      .text(item.title, 50, doc.y);

    doc.moveDown(0.5);

    // Item content
    if (Array.isArray(item.content)) {
      for (const bullet of item.content) {
        if (doc.y > doc.page.height - 100) {
          doc.addPage();
          await this.addPageHeader(doc, toolkit.country);
          doc.y = 120;
        }

        // Custom bullet point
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
    } else {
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

    // Item separator
    if (!isLastItem) {
      doc
        .moveTo(50, doc.y)
        .lineTo(doc.page.width - 50, doc.y)
        .lineWidth(0.5)
        .stroke(this.colors.border);
      doc.moveDown(0.8);
    }
  }

  private addPageFooter(doc: PDFKit.PDFDocument, country: string) {
    const footerY = doc.page.height - 50;

    // Footer line
    doc
      .moveTo(50, footerY)
      .lineTo(doc.page.width - 50, footerY)
      .lineWidth(1)
      .stroke(this.colors.border);

    // Footer content
    const currentDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    // Left: Document info
    doc
      .fillColor(this.colors.textLight)
      .fontSize(8)
      .font(this.fonts.regular)
      .text(`Document Downloaded: ${currentDate}`, 50, footerY + 10);

    // Center: Disclaimer
    const disclaimer = `This guide reflects the most accurate information as of the date listed. Content is sourced via WithinAfrica.co using official government channels and trusted global APIs. Information may change without notice. Always verify details with the relevant embassy or authority before traveling.`;

    doc.fontSize(7).text(disclaimer, 50, footerY + 22, {
      width: doc.page.width - 100,
      align: 'center',
      lineGap: 1,
    });

    // Bottom: Website
    doc
      .fontSize(8)
      .font(this.fonts.bold)
      .text('www.withinafrica.co', 0, footerY + 40, {
        align: 'center',
        width: doc.page.width,
      });
  }

  async emailToolkit(country: string, emailDto: EmailToolkitDto) {
    // Find user by email with their saved toolkits
    const user = await this.userRepository.findOne({
      where: { email: emailDto.email },
      relations: ['savedToolkit'],
    });

    if (!user) {
      throw new NotFoundException(
        `User with email ${emailDto.email} not found`,
      );
    }

    // Find the toolkit for the specified country
    const toolkit = await this.toolkitRepository.findOne({
      where: { country, isActive: true },
    });

    if (!toolkit) {
      throw new NotFoundException(
        `Toolkit for country code ${country} not found`,
      );
    }

    // Check if the user has already saved this toolkit
    const existingToolkit = user.savedToolkit?.find(
      (savedToolkit) => savedToolkit.country === country,
    );

    // If not already saved, save it to user's saved toolkits
    if (!existingToolkit) {
      const savedToolkit = this.savedToolkitRepository.create({
        country,
        userId: user.id,
        toolkitId: toolkit.id,
        savedAt: new Date(),
      });

      await this.savedToolkitRepository.save(savedToolkit);
    }

    // Generate PDF as buffer
    const pdfBuffer = await this.generateToolkitBuffer(toolkit);

    // Send email with PDF attachment
    await this.emailService.sendToolKitEMail({
      to: emailDto.email,
      subject: `${toolkit.country} Travel Toolkit - Complete Guide`,
      text: `Your comprehensive travel guide for ${toolkit.country} is attached. Safe travels!`,
      attachments: [
        {
          filename: `${country.toLowerCase()}_travel_toolkit.pdf`,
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

  private async generateToolkitBuffer(
    toolkit: CountryToolkit,
  ): Promise<Buffer> {
    return new Promise(async (resolve, reject) => {
      const chunks: Buffer[] = [];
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
        // Generate content
        await this.addCoverPage(doc, toolkit);
        await this.addTableOfContents(doc, toolkit);
        await this.addSections(doc, toolkit);
        await this.addTravelConfidentlyPage(doc, toolkit);

        // Finalize PDF
        doc.end();
      } catch (error) {
        reject(error);
      }
    });
  }
}
