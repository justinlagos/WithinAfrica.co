import { EnumsService } from './emum.service';
export declare class EnumsController {
    private readonly enumsService;
    constructor(enumsService: EnumsService);
    getAll(): typeof import("../../libs/common");
    getOne(name: string): any;
}
