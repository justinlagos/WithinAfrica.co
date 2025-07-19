import { ToolkitType } from '../entity/user-toolkit.entity';
export declare class ToolkitDto {
    id: string;
    title: string;
    type: ToolkitType;
    description: string;
    downloadUrl?: string;
}
