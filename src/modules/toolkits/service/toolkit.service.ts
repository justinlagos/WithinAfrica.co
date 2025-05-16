import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Response } from 'express';
import * as PDFDocument from 'pdfkit';
import { EmailToolkitDto } from '../dto/toolkit-email.dto';
import { CountryToolkit, ToolkitSection } from '../entity/toolkit.entity';
import { ToolkitRepository } from '../repository/toolkit.repository';
import { EmailService } from 'src/shared/email.service';

@Injectable()
export class ToolkitService {
  constructor() {}
  @Inject()
  private readonly toolkitRepository: ToolkitRepository;

  @Inject()
  private readonly emailService: EmailService;

  async generateToolkitPDF(countryCode: string, res: Response) {
    const toolkit = await this.toolkitRepository.findOne({
      where: { countryCode, isActive: true },
    });

    if (!toolkit) {
      throw new NotFoundException(
        `Toolkit for country code ${countryCode} not found`,
      );
    }

    // Create PDF document
    const doc = new PDFDocument({ margin: 50 });

    // Set response headers
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=${countryCode}_travel_toolkit.pdf`,
    );

    // Pipe PDF to response
    doc.pipe(res);

    // Add document title
    doc
      .fontSize(24)
      .text(`${toolkit.country} Travel Toolkit`, { align: 'center' });
    doc.moveDown();

    // Add last updated info
    doc
      .fontSize(10)
      .text(`Last updated: ${toolkit.lastRefreshed.toLocaleDateString()}`, {
        align: 'center',
      });
    doc.moveDown(2);

    // Sort sections by order
    const sortedSections = [...toolkit.sections].sort(
      (a, b) => a.order - b.order,
    );

    // Add each section
    sortedSections.forEach((section, index) => {
      this.addSectionToPDF(doc, section, index);
    });

    // Finalize PDF
    doc.end();

    return res;
  }

  private addSectionToPDF(
    doc: PDFKit.PDFDocument,
    section: ToolkitSection,
    index: number,
  ) {
    // Add section header
    doc.fontSize(16).text(section.title);
    doc.moveDown(0.5);

    if (section.description) {
      doc.fontSize(12).text(section.description);
      doc.moveDown(0.5);
    }

    // Sort items by order
    const sortedItems = [...section.items].sort((a, b) => a.order - b.order);

    // Add each item
    sortedItems.forEach((item) => {
      doc.fontSize(14).text(item.title);

      if (Array.isArray(item.content)) {
        // Handle list content
        item.content.forEach((bullet) => {
          doc.fontSize(12).text(`• ${bullet}`, { indent: 20 });
        });
      } else {
        // Handle text content
        doc.fontSize(12).text(item.content);
      }

      doc.moveDown();
    });

    // Add space between sections
    if (index < section.items.length - 1) {
      doc.moveDown();
    }
  }

  async emailToolkit(countryCode: string, emailDto: EmailToolkitDto) {
    const toolkit = await this.toolkitRepository.findOne({
      where: { countryCode, isActive: true },
    });

    if (!toolkit) {
      throw new NotFoundException(
        `Toolkit for country code ${countryCode} not found`,
      );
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
          filename: `${countryCode}_travel_toolkit.pdf`,
          content: pdfBuffer,
          contentType: 'application/pdf',
        },
      ],
    });

    return { success: true };
  }

  private async generateToolkitBuffer(
    toolkit: CountryToolkit,
  ): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      const chunks: Buffer[] = [];
      const doc = new PDFDocument({ margin: 50 });

      doc.on('data', (chunk) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      // Add document title
      doc
        .fontSize(24)
        .text(`${toolkit.country} Travel Toolkit`, { align: 'center' });
      doc.moveDown();

      // Add last updated info
      doc
        .fontSize(10)
        .text(`Last updated: ${toolkit.lastRefreshed.toLocaleDateString()}`, {
          align: 'center',
        });
      doc.moveDown(2);

      // Sort sections by order
      const sortedSections = [...toolkit.sections].sort(
        (a, b) => a.order - b.order,
      );

      // Add each section
      sortedSections.forEach((section, index) => {
        this.addSectionToPDF(doc, section, index);
      });

      // Finalize PDF
      doc.end();
    });
  }
}
