import { OnModuleInit } from '@nestjs/common';
import { SeederCommand } from './seeder-command';
export declare class SeederModule implements OnModuleInit {
    private readonly seederCommand;
    constructor(seederCommand: SeederCommand);
    onModuleInit(): Promise<void>;
}
