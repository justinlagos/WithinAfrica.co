import { ToolkitCategory } from 'src/libs/common';
import { ToolkitItem } from './ToolKitItem';
export interface ToolkitSection {
    category: ToolkitCategory;
    title: string;
    description?: string;
    icon?: string;
    items: ToolkitItem[];
    order: number;
}
