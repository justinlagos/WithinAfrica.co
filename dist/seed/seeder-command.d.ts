import { CommandRunner } from 'nest-commander';
interface Seeder {
    seed(): Promise<void>;
}
export declare class SeederCommand extends CommandRunner {
    private seeders;
    registerSeeder(name: string, seeder: Seeder): void;
    initSeeders(): Promise<void>;
    run(passedParams: string[]): Promise<void>;
}
export {};
