import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Response } from 'express';
import * as PDFDocument from 'pdfkit';
import { UserRepository } from 'src/modules/auth/repository/user.repository';
import { EmailService } from 'src/shared/email.service';
import { EmailToolkitDto } from '../dto/toolkit-email.dto';
import { CountryToolkit } from '../entity/toolkit.entity';
import { SavedToolKitRepository } from '../repository/saved-toolkit-repository';
import { ToolkitRepository } from '../repository/toolkit.repository';
import { ToolkitSection } from '../types/ToolKitSection';

@Injectable()
export class ToolkitService {
  constructor() {}
  @Inject()
  private readonly toolkitRepository: ToolkitRepository;

  @Inject()
  private readonly emailService: EmailService;

  @Inject()
  private readonly userRepository: UserRepository;

  @Inject()
  private readonly savedToolkitRepository: SavedToolKitRepository;

  // Modern color scheme
  private readonly colors = {
    primary: '#1E3A8A', // Deep blue
    secondary: '#3B82F6', // Bright blue
    accent: '#F59E0B', // Amber
    success: '#10B981', // Emerald
    text: '#1F2937', // Dark gray
    textLight: '#6B7280', // Medium gray
    background: '#F9FAFB', // Very light gray
    border: '#E5E7EB', // Light gray
    white: '#FFFFFF',
    warning: '#EF4444', // Red
  };

  // Safe built-in fonts
  private readonly fonts = {
    regular: 'Helvetica',
    bold: 'Helvetica-Bold',
    italic: 'Helvetica-Oblique',
    boldItalic: 'Helvetica-BoldOblique',
  };

  async generateToolkitPDF(country: string, res: Response) {
    const toolkit = await this.toolkitRepository.findOne({
      where: { country, isActive: true },
    });

    if (!toolkit) {
      throw new NotFoundException(
        `Toolkit for country code ${country} not found`,
      );
    }

    // Create PDF document with enhanced settings
    const doc = new PDFDocument({
      margin: 50,
      size: 'A4',
      info: {
        Title: `${toolkit.country} Travel Toolkit`,
        Author: 'Travel Services',
        Subject: `Complete travel guide for ${toolkit.country}`,
        Keywords: 'travel, visa, immigration, toolkit, guide',
        Creator: 'Travel Toolkit Generator v2.0',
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
    this.addCoverPage(doc, toolkit);
    this.addTableOfContents(doc, toolkit);
    this.addSections(doc, toolkit);
    // Temporarily removing footers to debug page count issue
    // this.addFooters(doc, toolkit);

    // Finalize PDF
    doc.end();
    return res;
  }

  private addCoverPage(doc: PDFKit.PDFDocument, toolkit: CountryToolkit) {
    // Modern gradient-style header
    doc.rect(0, 0, doc.page.width, 200).fill(this.colors.primary);

    // Add subtle overlay pattern
    for (let i = 0; i < 8; i++) {
      doc
        .circle(50 + i * 80, 50 + (i % 2) * 30, 20)
        .fill(this.colors.secondary)
        .opacity(0.1);
    }
    doc.opacity(1);

    // Country name with modern typography
    doc
      .fillColor(this.colors.white)
      .fontSize(42)
      .font(this.fonts.bold)
      .text(toolkit.country.toUpperCase(), 0, 60, {
        align: 'center',
        width: doc.page.width,
        characterSpacing: 2,
      });

    // Subtitle with elegant styling
    doc
      .fontSize(18)
      .font(this.fonts.regular)
      .text('COMPREHENSIVE TRAVEL GUIDE', 0, 115, {
        align: 'center',
        width: doc.page.width,
        characterSpacing: 4,
      });

    // Decorative line
    doc
      .moveTo(doc.page.width / 2 - 50, 150)
      .lineTo(doc.page.width / 2 + 50, 150)
      .lineWidth(3)
      .stroke(this.colors.accent);

    // Modern card-style info section
    const cardY = 250;
    const cardHeight = 160;

    // Card shadow effect
    doc.rect(55, cardY + 3, doc.page.width - 110, cardHeight).fill('#00000010');

    // Main card
    doc
      .rect(50, cardY, doc.page.width - 100, cardHeight)
      .fill(this.colors.white)
      .stroke(this.colors.border);

    // Card content
    doc
      .fillColor(this.colors.text)
      .fontSize(16)
      .font(this.fonts.regular)
      .text(
        `Essential information and requirements for traveling to ${toolkit.country}. ` +
          'This guide includes visa requirements, local customs, safety information, and practical tips.',
        70,
        cardY + 30,
        {
          width: doc.page.width - 140,
          align: 'left',
          lineGap: 6,
        },
      );

    // Status indicators
    const statusY = cardY + 100;

    // Active status
    doc.circle(80, statusY + 8, 4).fill(this.colors.success);

    doc
      .fontSize(12)
      .font(this.fonts.bold)
      .fillColor(this.colors.success)
      .text('ACTIVE', 95, statusY);

    // Last updated
    doc
      .fillColor(this.colors.textLight)
      .fontSize(11)
      .font(this.fonts.regular)
      .text('Last Updated:', 80, statusY + 20);

    doc
      .fillColor(this.colors.text)
      .fontSize(12)
      .font(this.fonts.bold)
      .text(
        toolkit.lastRefreshed.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        80,
        statusY + 35,
      );

    // Important notice banner
    const noticeY = 480;
    doc
      .rect(50, noticeY, doc.page.width - 100, 60)
      .fill(this.colors.accent)
      .opacity(0.1);

    doc.opacity(1).rect(50, noticeY, 5, 60).fill(this.colors.accent);

    doc
      .fillColor(this.colors.text)
      .fontSize(10)
      .font(this.fonts.bold)
      .text('⚠ IMPORTANT NOTICE', 70, noticeY + 12);

    doc
      .fontSize(9)
      .font(this.fonts.regular)
      .text(
        'Requirements may change without notice. Always verify current information with official sources.',
        70,
        noticeY + 28,
        { width: doc.page.width - 140 },
      );

    // Footer decoration
    doc
      .moveTo(0, doc.page.height - 50)
      .lineTo(doc.page.width, doc.page.height - 50)
      .lineWidth(2)
      .stroke(this.colors.primary);

    doc.addPage();
  }

  private addTableOfContents(doc: PDFKit.PDFDocument, toolkit: CountryToolkit) {
    // Header section
    doc
      .fillColor(this.colors.primary)
      .fontSize(28)
      .font(this.fonts.bold)
      .text('Table of Contents', 50, 60);

    // Decorative underline
    doc
      .moveTo(50, 105)
      .lineTo(200, 105)
      .lineWidth(3)
      .stroke(this.colors.accent);

    let yPosition = 130;
    const sortedSections = [...toolkit.sections].sort(
      (a, b) => a.order - b.order,
    );

    sortedSections.forEach((section, index) => {
      const pageNumber = index + 3; // Account for cover + TOC pages

      // Section number circle
      doc.circle(65, yPosition + 8, 10).fill(this.colors.secondary);

      doc
        .fillColor(this.colors.white)
        .fontSize(9)
        .font(this.fonts.bold)
        .text((index + 1).toString(), 61, yPosition + 4);

      // Section title
      doc
        .fillColor(this.colors.text)
        .fontSize(13)
        .font(this.fonts.regular)
        .text(section.title, 85, yPosition);

      // Dotted line
      const titleWidth = 85 + doc.widthOfString(section.title);
      const dotsWidth = doc.page.width - titleWidth - 80;
      const dotCount = Math.floor(dotsWidth / 8);

      doc
        .fillColor(this.colors.border)
        .fontSize(11)
        .text('·'.repeat(dotCount), titleWidth + 10, yPosition);

      // Page number
      doc
        .fillColor(this.colors.secondary)
        .fontSize(13)
        .font(this.fonts.bold)
        .text(pageNumber.toString(), doc.page.width - 70, yPosition);

      yPosition += 24;

      // Add section description if available (smaller and more compact)
      if (section.description && section.description.length < 100) {
        doc
          .fillColor(this.colors.textLight)
          .fontSize(9)
          .font(this.fonts.italic)
          .text(section.description, 85, yPosition - 12, {
            width: doc.page.width - 165,
          });
      }
    });

    doc.addPage();
  }

  private addSections(doc: PDFKit.PDFDocument, toolkit: CountryToolkit) {
    const sortedSections = [...toolkit.sections].sort(
      (a, b) => a.order - b.order,
    );

    sortedSections.forEach((section, sectionIndex) => {
      // Start each section on a new page
      if (sectionIndex > 0) {
        doc.addPage();
      }
      this.addSection(
        doc,
        section,
        sectionIndex + 1,
        sectionIndex === sortedSections.length - 1,
      );
    });
  }

  private addSection(
    doc: PDFKit.PDFDocument,
    section: ToolkitSection,
    sectionNumber: number,
    isLastSection: boolean,
  ) {
    // Section header with modern design
    const headerHeight = 70;

    // Header background with gradient effect
    doc.rect(0, 50, doc.page.width, headerHeight).fill(this.colors.primary);

    // Section number badge
    doc.circle(80, 85, 18).fill(this.colors.accent);

    doc
      .fillColor(this.colors.white)
      .fontSize(16)
      .font(this.fonts.bold)
      .text(sectionNumber.toString(), 74, 77);

    // Section title
    doc.fontSize(20).text(section.title, 110, 75);

    // Move to content area
    doc.y = 140;

    // Section description
    if (section.description) {
      doc
        .fillColor(this.colors.textLight)
        .fontSize(12)
        .font(this.fonts.italic)
        .text(section.description, 50, doc.y, {
          width: doc.page.width - 100,
          lineGap: 4,
        });
      doc.moveDown(1);
    }

    // Section items
    const sortedItems = [...section.items].sort((a, b) => a.order - b.order);

    sortedItems.forEach((item, itemIndex) => {
      this.addSectionItem(doc, item, itemIndex === sortedItems.length - 1);
    });
  }

  private addSectionItem(
    doc: PDFKit.PDFDocument,
    item: any,
    isLastItem: boolean,
  ) {
    // Only break page if we're very close to the bottom
    if (doc.y > doc.page.height - 80) {
      doc.addPage();
    }

    // Item title with modern styling
    doc
      .fillColor(this.colors.text)
      .fontSize(16)
      .font(this.fonts.bold)
      .text(item.title, 60, doc.y);

    // Accent line under title
    const titleY = doc.y;
    doc
      .moveTo(60, titleY + 18)
      .lineTo(150, titleY + 18)
      .lineWidth(2)
      .stroke(this.colors.accent);

    doc.y = titleY + 28;

    // Item content with enhanced formatting
    if (Array.isArray(item.content)) {
      // Modern bullet list
      item.content.forEach((bullet, bulletIndex) => {
        // Only break if absolutely necessary
        if (doc.y > doc.page.height - 70) {
          doc.addPage();
        }

        // Custom bullet design
        doc.rect(75, doc.y + 6, 6, 6).fill(this.colors.secondary);

        doc
          .fillColor(this.colors.text)
          .fontSize(11)
          .font(this.fonts.regular)
          .text(bullet, 90, doc.y, {
            width: doc.page.width - 140,
            lineGap: 3,
          });

        doc.moveDown(0.4);
      });
    } else {
      // Regular text content
      doc
        .fillColor(this.colors.text)
        .fontSize(11)
        .font(this.fonts.regular)
        .text(item.content, 60, doc.y, {
          width: doc.page.width - 110,
          align: 'justify',
          lineGap: 4,
        });
    }

    doc.moveDown(0.6);

    // Item separator - lighter approach
    if (!isLastItem) {
      doc
        .moveTo(60, doc.y)
        .lineTo(doc.page.width - 60, doc.y)
        .lineWidth(0.5)
        .stroke(this.colors.border);
      doc.moveDown(0.6);
    }
  }

  private addFooters(doc: PDFKit.PDFDocument, toolkit: CountryToolkit) {
    // Instead of using bufferedPageRange which might include extra pages,
    // we'll add footers as we go and then do a final pass
    let pageCount = 1; // Start at 1 for cover page

    try {
      // Count actual pages by trying to switch to them
      while (true) {
        try {
          doc.switchToPage(pageCount);
          pageCount++;
        } catch (e) {
          break; // No more pages
        }
      }

      // Now add footers to the actual pages (pageCount - 1 is the last valid page)
      const totalPages = pageCount - 1;

      for (let pageNum = 1; pageNum < totalPages; pageNum++) {
        // Skip cover page (0)
        doc.switchToPage(pageNum);

        // Simple footer line
        doc
          .moveTo(50, doc.page.height - 50)
          .lineTo(doc.page.width - 50, doc.page.height - 50)
          .lineWidth(1)
          .stroke(this.colors.border);

        // Footer content - left side
        doc
          .fillColor(this.colors.textLight)
          .fontSize(9)
          .font(this.fonts.regular)
          .text(`${toolkit.country} Travel Toolkit`, 50, doc.page.height - 35);

        // Page number - right side
        doc
          .fillColor(this.colors.primary)
          .fontSize(9)
          .font(this.fonts.bold)
          .text(
            `Page ${pageNum} of ${totalPages - 1}`,
            doc.page.width - 150,
            doc.page.height - 35,
          );

        // Generation date - center
        doc
          .fillColor(this.colors.textLight)
          .fontSize(8)
          .font(this.fonts.regular)
          .text(
            `Generated: ${new Date().toLocaleDateString('en-US')}`,
            0,
            doc.page.height - 20,
            {
              width: doc.page.width,
              align: 'center',
            },
          );
      }
    } catch (error) {
      // If there's any error, fall back to a simpler approach
      console.warn('Footer generation warning:', error);
    }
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
    return new Promise((resolve, reject) => {
      const chunks: Buffer[] = [];
      const doc = new PDFDocument({
        margin: 50,
        size: 'A4',
        info: {
          Title: `${toolkit.country} Travel Toolkit`,
          Author: 'Travel Services',
          Subject: `Complete travel guide for ${toolkit.country}`,
          Keywords: 'travel, visa, immigration, toolkit, guide',
          Creator: 'Travel Toolkit Generator v2.0',
        },
      });

      doc.on('data', (chunk) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      // Generate content
      this.addCoverPage(doc, toolkit);
      this.addTableOfContents(doc, toolkit);
      this.addSections(doc, toolkit);
      // Temporarily removing footers to debug page count issue
      // this.addFooters(doc, toolkit);

      // Finalize PDF
      doc.end();
    });
  }
}
