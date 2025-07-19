import { OnModuleInit } from '@nestjs/common';
import { Airport } from '../dto/airtport.dto';
export declare class AirportService implements OnModuleInit {
    private airports;
    onModuleInit(): Promise<void>;
    search(term: string): Airport[];
}
