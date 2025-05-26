import { Injectable, Logger } from '@nestjs/common';
import { ToolkitCategory } from 'src/libs/common';
import { OpenAiService } from 'src/modules/openai/service/openai.service';
import { CountryToolkit } from '../entity/toolkit.entity';
import { ToolkitRepository } from '../repository/toolkit.repository';
import { ToolkitItem } from '../types/ToolKitItem';
import { ToolkitSection } from '../types/ToolKitSection';

@Injectable()
export class ToolkitDataPopulator {
  private readonly logger = new Logger(ToolkitDataPopulator.name);

  constructor(
    private readonly toolkitRepository: ToolkitRepository,
    private readonly openAiService: OpenAiService,
  ) {}

  async populateCountryToolkit(countryCode: string, countryName: string) {
    this.logger.log(
      `Starting toolkit population for ${countryName} (${countryCode})`,
    );

    // Create base toolkit structure
    const toolkit: Partial<CountryToolkit> = {
      country: countryName,
      countryCode: countryCode,
      lastRefreshed: new Date(),
      expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      isActive: true,
      sections: [],
    };

    // Populate each section using OpenAI
    toolkit.sections = await Promise.all([
      this.getVisaSection(countryCode, countryName),
      this.getHealthSection(countryCode, countryName),
      this.getMoneySection(countryCode, countryName),
      this.getCultureSection(countryCode, countryName),
      this.getTransportationSection(countryCode, countryName),
      this.getPackingSection(countryCode, countryName),
      this.getEmergencySection(countryCode, countryName),
      this.getLanguageSection(countryCode, countryName),
    ]);

    const savedToolkit = await this.toolkitRepository.create(toolkit);
    this.logger.log(
      `Successfully populated toolkit for ${countryName} (${countryCode})`,
    );

    return savedToolkit;
  }

  private async generateSectionWithOpenAI(
    prompt: string,
    category: ToolkitCategory,
    title: string,
    description: string,
    order: number,
    itemTemplate: any,
  ): Promise<ToolkitSection> {
    try {
      // Construct a complete prompt with system instructions
      const fullPrompt = `You are a travel information specialist creating detailed, accurate travel guides. Provide factual, up-to-date information formatted as JSON. Ensure all data is accurate as of 2025.

${prompt}`;

      // Use the OpenAiService instead of direct OpenAI API calls
      const responseContent = await this.openAiService.askChatGPT(fullPrompt);

      // Parse the JSON response
      let data;
      try {
        data = JSON.parse(responseContent);
      } catch (parseError) {
        this.logger.error(
          `Error parsing JSON response for ${category} section: ${parseError.message}`,
        );
        return this.createFallbackSection(category, title, order);
      }

      // Map the data to ToolkitItems using the provided template
      const items = this.mapDataToItems(data, itemTemplate);

      return {
        category,
        title,
        icon: this.getCategoryIcon(category),
        description,
        order,
        items,
      };
    } catch (error) {
      this.logger.error(
        `Error generating ${category} section: ${error.message}`,
      );
      return this.createFallbackSection(category, title, order);
    }
  }

  // 1. VISA & IMMIGRATION SECTION
  private async getVisaSection(
    countryCode: string,
    countryName: string,
  ): Promise<ToolkitSection> {
    const prompt = `
      Create a detailed visa and immigration guide for travelers to ${countryName} (${countryCode}).
      Include visa requirements, application process, entry restrictions, customs information, and embassy contacts.
      Format the information as a JSON object with the following structure:
      {
        "visaRequirements": "Detailed information about visa types and requirements",
        "applicationProcess": "Step-by-step application instructions and processing times",
        "entryRestrictions": "Any entry restrictions or requirements",
        "customsInformation": "Details about customs regulations and import restrictions",
        "embassyContacts": "Embassy and consulate contact information for major countries"
      }
      
      Be specific and detailed with information that would be accurate in 2025.
    `;

    const itemTemplate = [
      {
        title: 'Visa Requirements',
        content: 'data.visaRequirements',
        order: 1,
      },
      {
        title: 'Application Process',
        content: 'data.applicationProcess',
        order: 2,
      },
      {
        title: 'Entry Restrictions',
        content: 'data.entryRestrictions',
        order: 3,
      },
      {
        title: 'Customs Information',
        content: 'data.customsInformation',
        order: 4,
      },
      {
        title: 'Embassy Contacts',
        content: 'data.embassyContacts',
        order: 5,
        type: 'contact',
      },
    ];

    return this.generateSectionWithOpenAI(
      prompt,
      'VISA_IMMIGRATION',
      'Visa & Immigration',
      'Essential visa and entry information',
      1,
      itemTemplate,
    );
  }

  // 2. HEALTH & SAFETY SECTION
  private async getHealthSection(
    countryCode: string,
    countryName: string,
  ): Promise<ToolkitSection> {
    const prompt = `
      Create a detailed health and safety guide for travelers to ${countryName} (${countryCode}).
      Include required and recommended vaccinations, health facilities information, emergency numbers, and travel insurance tips.
      Format the information as a JSON object with the following structure:
      {
        "requiredVaccinations": ["List of required vaccinations with details"],
        "recommendedVaccinations": ["List of recommended vaccinations with details"],
        "healthFacilities": "Information about hospitals, clinics, and pharmacies",
        "emergencyNumbers": "Emergency service contact numbers (police, ambulance, fire)",
        "insuranceTips": "Advice on travel insurance coverage needed for this country"
      }
      
      Be specific and detailed with information that would be accurate in 2025.
    `;

    const itemTemplate = [
      {
        title: 'Required Vaccinations',
        content: 'data.requiredVaccinations',
        order: 1,
        type: 'list',
      },
      {
        title: 'Recommended Vaccinations',
        content: 'data.recommendedVaccinations',
        order: 2,
        type: 'list',
      },
      {
        title: 'Health Facilities',
        content: 'data.healthFacilities',
        order: 3,
      },
      {
        title: 'Emergency Numbers',
        content: 'data.emergencyNumbers',
        order: 4,
        type: 'contact',
      },
      {
        title: 'Travel Insurance Tips',
        content: 'data.insuranceTips',
        order: 5,
      },
    ];

    return this.generateSectionWithOpenAI(
      prompt,
      'HEALTH_SAFETY',
      'Health & Safety',
      'Important health and safety information',
      2,
      itemTemplate,
    );
  }

  // 3. MONEY MATTERS SECTION
  private async getMoneySection(
    countryCode: string,
    countryName: string,
  ): Promise<ToolkitSection> {
    const prompt = `
      Create a detailed money guide for travelers to ${countryName} (${countryCode}).
      Include currency information, banking & ATM details, tipping guidelines, and budget recommendations.
      Format the information as a JSON object with the following structure:
      {
        "currencyInfo": "Details about the local currency, exchange rates, and where to exchange money",
        "bankingDetails": "Information about banks, ATMs, credit card acceptance, and banking hours",
        "tippingGuidelines": "Detailed tipping etiquette for restaurants, hotels, taxis, guides, etc.",
        "budgetRecommendations": "Daily budget estimates for budget, mid-range, and luxury travelers"
      }
      
      Be specific and detailed with information that would be accurate in 2025.
    `;

    const itemTemplate = [
      { title: 'Currency Information', content: 'data.currencyInfo', order: 1 },
      { title: 'Banking & ATMs', content: 'data.bankingDetails', order: 2 },
      {
        title: 'Tipping Guidelines',
        content: 'data.tippingGuidelines',
        order: 3,
      },
      {
        title: 'Budget Recommendations',
        content: 'data.budgetRecommendations',
        order: 4,
      },
    ];

    return this.generateSectionWithOpenAI(
      prompt,
      'MONEY',
      'Money Matters',
      'Currency, banking, and financial information',
      3,
      itemTemplate,
    );
  }

  // 4. LOCAL CULTURE SECTION
  private async getCultureSection(
    countryCode: string,
    countryName: string,
  ): Promise<ToolkitSection> {
    const prompt = `
      Create a detailed cultural guide for travelers to ${countryName} (${countryCode}).
      Include cultural norms, religious customs, business etiquette, and local festivals.
      Format the information as a JSON object with the following structure:
      {
        "culturalNorms": "Social customs, taboos, appropriate behavior, dress codes, etc.",
        "religiousCustoms": "Major religions, religious practices, and respectful behavior at religious sites",
        "businessEtiquette": "Professional customs, meeting protocols, gift-giving norms, etc.",
        "localFestivals": [
          {"name": "Festival name", "date": "When it occurs", "description": "Description of the festival"}
        ]
      }
      
      Include at least 3-5 important local festivals. Be specific and detailed with information that would be accurate in 2025.
    `;

    const itemTemplate = [
      { title: 'Cultural Norms', content: 'data.culturalNorms', order: 1 },
      {
        title: 'Religious Customs',
        content: 'data.religiousCustoms',
        order: 2,
      },
      {
        title: 'Business Etiquette',
        content: 'data.businessEtiquette',
        order: 3,
      },
      {
        title: 'Local Festivals',
        contentTransform: (data) => {
          return data.localFestivals
            .map(
              (festival) =>
                `${festival.name} - ${festival.date}: ${festival.description}`,
            )
            .join('\n\n');
        },
        order: 4,
        type: 'list',
      },
    ];

    return this.generateSectionWithOpenAI(
      prompt,
      'CULTURE',
      'Local Culture',
      'Cultural norms and local customs',
      4,
      itemTemplate,
    );
  }

  // 5. TRANSPORTATION SECTION
  private async getTransportationSection(
    countryCode: string,
    countryName: string,
  ): Promise<ToolkitSection> {
    const prompt = `
      Create a detailed transportation guide for travelers to ${countryName} (${countryCode}).
      Include overview of getting around, public transit options, taxi services, and driving information.
      Format the information as a JSON object with the following structure:
      {
        "gettingAround": "Overview of transportation options and general advice",
        "publicTransit": "Details about buses, trains, metros, and other public transportation",
        "taxiServices": "Information about taxis, ride-sharing apps, and safety considerations",
        "drivingInfo": "Rules of the road, license requirements, road conditions, and parking"
      }
      
      Be specific and detailed with information that would be accurate in 2025.
    `;

    const itemTemplate = [
      { title: 'Getting Around', content: 'data.gettingAround', order: 1 },
      { title: 'Public Transit', content: 'data.publicTransit', order: 2 },
      { title: 'Taxi Services', content: 'data.taxiServices', order: 3 },
      { title: 'Driving Information', content: 'data.drivingInfo', order: 4 },
    ];

    return this.generateSectionWithOpenAI(
      prompt,
      'TRANSPORTATION',
      'Transportation',
      'Getting around safely and efficiently',
      5,
      itemTemplate,
    );
  }

  // 6. PACKING GUIDE SECTION
  private async getPackingSection(
    countryCode: string,
    countryName: string,
  ): Promise<ToolkitSection> {
    const prompt = `
      Create a detailed packing guide for travelers to ${countryName} (${countryCode}).
      Include seasonal clothing recommendations, essential items, electronics & adapters info, and medication tips.
      Format the information as a JSON object with the following structure:
      {
        "seasonalClothing": "Clothing recommendations for different seasons and regions",
        "essentialItems": ["List of must-pack items specific to this country"],
        "electronicsInfo": "Power outlet types, voltage information, and adapter recommendations",
        "medicationTips": "Advice on medications to bring, availability of medicines, and health precautions"
      }
      
      Include at least 7-10 essential items in the list. Be specific and detailed with information that would be accurate in 2025.
    `;

    const itemTemplate = [
      {
        title: 'Seasonal Clothing',
        content: 'data.seasonalClothing',
        order: 1,
      },
      {
        title: 'Essential Items',
        content: 'data.essentialItems',
        order: 2,
        type: 'list',
      },
      {
        title: 'Electronics & Adapters',
        content: 'data.electronicsInfo',
        order: 3,
      },
      { title: 'Medication Tips', content: 'data.medicationTips', order: 4 },
    ];

    return this.generateSectionWithOpenAI(
      prompt,
      'PACKING',
      'Packing Guide',
      'Essential items to pack for your trip',
      6,
      itemTemplate,
    );
  }

  // 7. EMERGENCY CONTACTS SECTION
  private async getEmergencySection(
    countryCode: string,
    countryName: string,
  ): Promise<ToolkitSection> {
    const prompt = `
      Create a detailed emergency contacts guide for travelers to ${countryName} (${countryCode}).
      Include emergency services contacts, embassy emergency contacts, and emergency procedures.
      Format the information as a JSON object with the following structure:
      {
        "emergencyServices": [
          {"service": "Service name (e.g., Police)", "number": "Contact number"}
        ],
        "embassyEmergency": "Emergency contact information for major foreign embassies",
        "emergencyProcedures": "Step-by-step procedures for handling emergencies while traveling"
      }
      
      Include at least 4-5 emergency services with their contact numbers. Be specific and detailed with information that would be accurate in 2025.
    `;

    const itemTemplate = [
      {
        title: 'Emergency Services',
        contentTransform: (data) => {
          return data.emergencyServices
            .map((service) => `${service.service}: ${service.number}`)
            .join('\n');
        },
        order: 1,
        type: 'contact',
      },
      {
        title: 'Embassy Emergency Contact',
        content: 'data.embassyEmergency',
        order: 2,
        type: 'contact',
      },
      {
        title: 'Emergency Procedures',
        content: 'data.emergencyProcedures',
        order: 3,
      },
    ];

    return this.generateSectionWithOpenAI(
      prompt,
      'EMERGENCY',
      'Emergency Contacts',
      'Important emergency contacts and procedures',
      7,
      itemTemplate,
    );
  }

  // 8. LANGUAGE GUIDE SECTION
  private async getLanguageSection(
    countryCode: string,
    countryName: string,
  ): Promise<ToolkitSection> {
    const prompt = `
      Create a detailed language guide for travelers to ${countryName} (${countryCode}).
      Include official languages, basic greetings, essential phrases, and numbers.
      Format the information as a JSON object with the following structure:
      {
        "officialLanguages": "Information about the official and commonly spoken languages",
        "basicGreetings": [
          {"phrase": "Local phrase", "pronunciation": "How to pronounce it", "meaning": "English translation"}
        ],
        "essentialPhrases": [
          {"phrase": "Local phrase", "pronunciation": "How to pronounce it", "meaning": "English translation"}
        ],
        "numbers": [
          {"number": "1", "word": "Local word", "pronunciation": "How to pronounce it"}
        ]
      }
      
      Include at least 5 basic greetings, 8 essential phrases, and numbers 1-10. Be specific and detailed with information that would be accurate in 2025.
    `;

    const itemTemplate = [
      {
        title: 'Official Languages',
        content: 'data.officialLanguages',
        order: 1,
      },
      {
        title: 'Basic Greetings',
        contentTransform: (data) => {
          return data.basicGreetings
            .map(
              (greeting) =>
                `${greeting.phrase}: ${greeting.pronunciation} - ${greeting.meaning}`,
            )
            .join('\n');
        },
        order: 2,
      },
      {
        title: 'Essential Phrases',
        contentTransform: (data) => {
          return data.essentialPhrases
            .map(
              (phrase) =>
                `${phrase.phrase}: ${phrase.pronunciation} - ${phrase.meaning}`,
            )
            .join('\n');
        },
        order: 3,
      },
      {
        title: 'Numbers',
        contentTransform: (data) => {
          return data.numbers
            .map((num) => `${num.number}: ${num.word} (${num.pronunciation})`)
            .join('\n');
        },
        order: 4,
      },
    ];

    return this.generateSectionWithOpenAI(
      prompt,
      'LANGUAGE',
      'Language Guide',
      'Essential phrases and language tips',
      8,
      itemTemplate,
    );
  }

  // Helper method to map API data to ToolkitItems
  private mapDataToItems(data: any, itemTemplate: any[]): ToolkitItem[] {
    return itemTemplate.map((template) => {
      let content;

      if (template.contentTransform) {
        // Use custom transform function if provided
        content = template.contentTransform(data);
      } else {
        // Use dot notation path to get content from data
        const path = template.content.split('.');
        content = path.reduce((obj, key) => obj?.[key], data);
      }

      return {
        title: template.title,
        content: content || 'Information not available',
        order: template.order,
        type: template.type,
      };
    });
  }

  private createFallbackSection(
    category: string,
    title: string,
    order: number,
  ): ToolkitSection {
    return {
      category: category as ToolkitCategory,
      title: title,
      icon: this.getCategoryIcon(category),
      description: 'Information currently being updated',
      order: order,
      items: [
        {
          title: 'Information Coming Soon',
          content:
            'Our team is working to verify the latest information for this section.',
          order: 1,
        },
      ],
    };
  }

  private getCategoryIcon(category: string): string {
    const iconMap = {
      VISA_IMMIGRATION: 'document',
      HEALTH_SAFETY: 'medical',
      MONEY: 'currency',
      CULTURE: 'culture',
      TRANSPORTATION: 'transportation',
      PACKING: 'suitcase',
      EMERGENCY: 'emergency',
      LANGUAGE: 'language',
    };

    return iconMap[category] || 'info';
  }
}
