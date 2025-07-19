import { ToolkitType } from '../../toolkits/entity/user-toolkit.entity';
export declare class UserToolkitDto {
    id: string;
    title: string;
    type: ToolkitType;
    description: string;
    downloadUrl?: string;
}
