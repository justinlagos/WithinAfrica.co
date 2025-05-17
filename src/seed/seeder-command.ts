import { Injectable, OnModuleInit } from '@nestjs/common';
import { Command, CommandRunner } from 'nest-commander';
import { ToolkitSeederService } from './toolkit-seeder';

// Seeder interface
interface Seeder {
  seed(): Promise<void>;
}

@Command({ name: 'seed', description: 'Run database seeders' })
@Injectable()
export class SeederCommand extends CommandRunner implements OnModuleInit {
  private seeders: Record<string, Seeder> = {};

  constructor() {
    super();
  }

  async onModuleInit(): Promise<void> {
    console.log('Running seeders on application startup...');
    try {
      const toolkitSeeder = this.seeders['toolkit'];
      if (toolkitSeeder) {
        await toolkitSeeder.seed();
        console.log('Toolkit seeder completed successfully on startup.');
      } else {
        console.warn('Toolkit seeder not registered.');
      }
    } catch (error) {
      console.error('Error running toolkit seeder on startup:', error.message);
    }
  }

  async run(passedParams: string[]): Promise<void> {
    const [seederName] = passedParams;

    if (!seederName) {
      console.error('Error: Please specify a seeder to run.');
      return;
    }

    const seeder = this.seeders[seederName];
    if (!seeder) {
      console.error(`Error: Seeder "${seederName}" not found.`);
      return;
    }

    console.log(`Running seeder: ${seederName}`);
    try {
      await seeder.seed();
      console.log(`Seeder "${seederName}" completed successfully.`);
    } catch (error) {
      console.error(`Error running seeder "${seederName}":`, error.message);
    }
  }

  registerSeeder(name: string, seeder: Seeder): void {
    this.seeders[name] = seeder;
  }
}

// Example Seeder Implementations
@Injectable()
export class ToolKitSeeder implements Seeder {
  constructor(private readonly toolkitSeederService: ToolkitSeederService) {}

  async seed(): Promise<void> {
    console.log('Seeding toolkits...');
    try {
      console.log('Starting toolkit seeding process...');
      await this.toolkitSeederService.seedToolkitData();
      console.log('Toolkit seeding completed successfully.');
    } catch (error) {
      console.error(`Toolkit seeding failed: ${error.message}`, error.stack);
    }
  }
}
