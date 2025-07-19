import { BaseEntity } from 'src/libs/core/base/baseEntity';
export declare class Blog extends BaseEntity {
    topic: string;
    date: string;
    readTimeMinutes: number;
    author: string;
    authorDetail: string;
    content: string;
    category: string;
    feature: boolean;
    image: string;
    authorImage: string;
    slug: string;
    excerpt: string;
}
