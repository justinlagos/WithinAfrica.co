import { UserRepository } from 'src/modules/auth/repository/user.repository';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Response } from 'express';
import * as PDFDocument from 'pdfkit';
import { EmailToolkitDto } from '../dto/toolkit-email.dto';
import { CountryToolkit, ToolkitSection } from '../entity/toolkit.entity';
import { ToolkitRepository } from '../repository/toolkit.repository';
import { EmailService } from 'src/shared/email.service';
import { SavedToolKitRepository } from '../repository/saved-toolkit-repository';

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

  // Color scheme for the PDF
  private readonly colors = {
    primary: '#2C3E50',
    secondary: '#3498DB',
    accent: '#E74C3C',
    text: '#2C3E50',
    lightGray: '#F8F9FA',
    mediumGray: '#BDC3C7',
    darkGray: '#7F8C8D',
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

    // Create PDF document with better settings
    const doc = new PDFDocument({
      margin: 60,
      size: 'A4',
      info: {
        Title: `${toolkit.country} Travel Toolkit`,
        Author: 'Travel Services',
        Subject: `Travel information for ${toolkit.country}`,
        Keywords: 'travel, visa, immigration, toolkit',
      },
    });

    // Set response headers
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=${country}_travel_toolkit.pdf`,
    );

    // Pipe PDF to response
    doc.pipe(res);

    // Add cover page
    this.addCoverPage(doc, toolkit);

    // Add table of contents
    this.addTableOfContents(doc, toolkit);

    // Sort sections by order
    const sortedSections = [...toolkit.sections].sort(
      (a, b) => a.order - b.order,
    );

    // Add each section with improved styling
    sortedSections.forEach((section, index) => {
      this.addSectionToPDF(doc, section, index, sortedSections.length);
    });

    // Add footer to all pages
    this.addFooter(doc, toolkit);

    // Finalize PDF
    doc.end();

    return res;
  }

  private addCoverPage(doc: PDFKit.PDFDocument, toolkit: CountryToolkit) {
    // Add header decoration
    doc.rect(0, 0, doc.page.width, 120).fill(this.colors.primary);

    // Country name (large)
    doc
      .fillColor('white')
      .fontSize(36)
      .font('Helvetica-Bold')
      .text(toolkit.country.toUpperCase(), 60, 40, {
        align: 'center',
        width: doc.page.width - 120,
      });

    // Travel Toolkit subtitle
    doc
      .fontSize(24)
      .font('Helvetica')
      .text('Travel Toolkit', 60, 90, {
        align: 'center',
        width: doc.page.width - 120,
      });

    // Reset color and add main content
    doc.fillColor(this.colors.text);

    // Add decorative icon or shape
    doc.circle(doc.page.width / 2, 200, 40).fill(this.colors.secondary);

    doc
      .fillColor('white')
      .fontSize(30)
      .text('✈', doc.page.width / 2 - 15, 185);

    // Add description box
    doc
      .fillColor(this.colors.text)
      .fontSize(14)
      .font('Helvetica')
      .text(
        `This comprehensive guide contains essential information for traveling to ${toolkit.country}. ` +
          'Please review all sections carefully before your departure.',
        60,
        280,
        {
          width: doc.page.width - 120,
          align: 'center',
          lineGap: 8,
        },
      );

    // Add last updated with better styling
    doc
      .rect(60, 380, doc.page.width - 120, 50)
      .fill(this.colors.lightGray)
      .stroke(this.colors.mediumGray);

    doc
      .fillColor(this.colors.darkGray)
      .fontSize(12)
      .font('Helvetica-Bold')
      .text('LAST UPDATED', 80, 395);

    doc
      .fontSize(16)
      .font('Helvetica')
      .text(
        toolkit.lastRefreshed.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        80,
        410,
      );

    // Add disclaimer
    doc
      .fillColor(this.colors.accent)
      .fontSize(10)
      .font('Helvetica-Oblique')
      .text(
        'Important: Travel requirements may change. Always verify current requirements with official sources before traveling.',
        60,
        480,
        {
          width: doc.page.width - 120,
          align: 'center',
        },
      );

    // Start new page for content
    doc.addPage();
  }

  private addTableOfContents(doc: PDFKit.PDFDocument, toolkit: CountryToolkit) {
    // Table of Contents header
    doc
      .fillColor(this.colors.primary)
      .fontSize(24)
      .font('Helvetica-Bold')
      .text('Table of Contents', 60, 60);

    doc
      .moveTo(60, 100)
      .lineTo(doc.page.width - 60, 100)
      .stroke(this.colors.mediumGray);

    let yPosition = 130;
    const sortedSections = [...toolkit.sections].sort(
      (a, b) => a.order - b.order,
    );

    sortedSections.forEach((section, index) => {
      doc
        .fillColor(this.colors.text)
        .fontSize(14)
        .font('Helvetica')
        .text(`${index + 1}. ${section.title}`, 80, yPosition);

      // Add dotted line
      const dotsStart =
        80 + doc.widthOfString(`${index + 1}. ${section.title}`) + 10;
      const dotsEnd = doc.page.width - 120;
      const pageNumber = index + 3; // Adjust based on cover + TOC pages

      doc
        .fontSize(12)
        .text(
          '.'.repeat(Math.floor((dotsEnd - dotsStart) / 6)),
          dotsStart,
          yPosition + 2,
        );

      doc.fontSize(14).text(pageNumber.toString(), dotsEnd, yPosition);

      yPosition += 30;
    });

    doc.addPage();
  }

  private addSectionToPDF(
    doc: PDFKit.PDFDocument,
    section: ToolkitSection,
    index: number,
    totalSections: number,
  ) {
    const startY = doc.y;

    // Section header with background
    doc
      .rect(60, doc.y - 10, doc.page.width - 120, 50)
      .fill(this.colors.secondary)
      .stroke(this.colors.primary);

    doc
      .fillColor('white')
      .fontSize(18)
      .font('Helvetica-Bold')
      .text(section.title, 80, doc.y + 15);

    doc.moveDown(3);

    // Section description with better styling
    if (section.description) {
      doc
        .fillColor(this.colors.text)
        .fontSize(12)
        .font('Helvetica-Oblique')
        .text(section.description, 60, doc.y, {
          width: doc.page.width - 120,
          lineGap: 4,
        });
      doc.moveDown(1);
    }

    // Sort items by order
    const sortedItems = [...section.items].sort((a, b) => a.order - b.order);

    // Add each item with improved styling
    sortedItems.forEach((item, itemIndex) => {
      // Check if we need a new page
      if (doc.y > doc.page.height - 150) {
        doc.addPage();
      }

      // Item title with accent line
      doc
        .fillColor(this.colors.accent)
        .fontSize(16)
        .font('Helvetica-Bold')
        .text(item.title, 60, doc.y);

      // Add accent line under title
      const titleWidth = doc.widthOfString(item.title);
      doc
        .moveTo(60, doc.y + 5)
        .lineTo(60 + titleWidth, doc.y + 5)
        .stroke(this.colors.accent);

      doc.moveDown(0.8);

      // Item content with better formatting
      if (Array.isArray(item.content)) {
        // Handle list content with custom bullets
        item.content.forEach((bullet, bulletIndex) => {
          if (doc.y > doc.page.height - 100) {
            doc.addPage();
          }

          // Custom bullet point
          doc
            .fillColor(this.colors.secondary)
            .circle(75, doc.y + 7, 3)
            .fill();

          doc
            .fillColor(this.colors.text)
            .fontSize(12)
            .font('Helvetica')
            .text(bullet, 90, doc.y, {
              width: doc.page.width - 150,
              lineGap: 4,
            });

          doc.moveDown(0.5);
        });
      } else {
        // Handle text content with justified alignment
        doc
          .fillColor(this.colors.text)
          .fontSize(12)
          .font('Helvetica')
          .text(item.content, 60, doc.y, {
            width: doc.page.width - 120,
            align: 'justify',
            lineGap: 5,
          });
      }

      doc.moveDown(1);

      // Add subtle separator between items (except last item)
      if (itemIndex < sortedItems.length - 1) {
        doc
          .moveTo(60, doc.y)
          .lineTo(doc.page.width - 60, doc.y)
          .stroke(this.colors.lightGray);
        doc.moveDown(0.5);
      }
    });

    // Add section separator (except last section)
    if (index < totalSections - 1) {
      doc.moveDown(2);

      // Add decorative section break
      doc.rect(60, doc.y, doc.page.width - 120, 2).fill(this.colors.mediumGray);

      doc.moveDown(2);

      // Start new page for next section if needed
      if (doc.y > doc.page.height - 200) {
        doc.addPage();
      }
    }
  }

  private addFooter(doc: PDFKit.PDFDocument, toolkit: CountryToolkit) {
    const range = doc.bufferedPageRange();

    for (let i = range.start; i < range.start + range.count; i++) {
      doc.switchToPage(i);

      // Add footer line
      doc
        .moveTo(60, doc.page.height - 80)
        .lineTo(doc.page.width - 60, doc.page.height - 80)
        .stroke(this.colors.lightGray);

      // Add footer content
      doc
        .fillColor(this.colors.darkGray)
        .fontSize(10)
        .font('Helvetica')
        .text(`${toolkit.country} Travel Toolkit`, 60, doc.page.height - 60, {
          width: 200,
          align: 'left',
        });

      // Page number (skip for cover page)
      if (i > 0) {
        doc.text(`Page ${i} of ${range.count - 1}`, 0, doc.page.height - 60, {
          width: doc.page.width - 60,
          align: 'right',
        });
      }

      // Add generation timestamp
      doc.text(
        `Generated: ${new Date().toLocaleDateString('en-US')}`,
        60,
        doc.page.height - 45,
        { width: doc.page.width - 120, align: 'center' },
      );
    }
  }

  async emailToolkit(country: string, emailDto: EmailToolkitDto) {
    // Find user by email with their saved toolkits
    const user = await this.userRepository.findOne({
      where: { email: emailDto.email },
      relations: ['savedToolkits'],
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
      subject: `${toolkit.country} Travel Toolkit`,
      text: `Here is your travel toolkit for ${toolkit.country}. Safe travels!`,
      attachments: [
        {
          filename: `${country}_travel_toolkit.pdf`,
          content: pdfBuffer,
          contentType: 'application/pdf',
        },
      ],
    });

    return {
      success: true,
      message: existingToolkit
        ? 'Toolkit sent successfully'
        : 'Toolkit sent and saved to your profile',
    };
  }
  private async generateToolkitBuffer(
    toolkit: CountryToolkit,
  ): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      const chunks: Buffer[] = [];
      const doc = new PDFDocument({
        margin: 60,
        size: 'A4',
        info: {
          Title: `${toolkit.country} Travel Toolkit`,
          Author: 'Travel Services',
          Subject: `Travel information for ${toolkit.country}`,
          Keywords: 'travel, visa, immigration, toolkit',
        },
      });

      doc.on('data', (chunk) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      // Add cover page
      this.addCoverPage(doc, toolkit);

      // Add table of contents
      this.addTableOfContents(doc, toolkit);

      // Sort sections by order
      const sortedSections = [...toolkit.sections].sort(
        (a, b) => a.order - b.order,
      );

      // Add each section with improved styling
      sortedSections.forEach((section, index) => {
        this.addSectionToPDF(doc, section, index, sortedSections.length);
      });

      // Add footer to all pages
      this.addFooter(doc, toolkit);

      // Finalize PDF
      doc.end();
    });
  }
}
