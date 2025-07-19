export interface ToolkitItem {
    title: string;
    content: string | string[];
    order: number;
    type?: 'text' | 'list' | 'contact' | 'recommendation';
    icon?: string;
}
