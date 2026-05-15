export interface Artwork {
    _id: string;
    title: string;
    slug: string;
    imageUrl: string;
    category: 'digital' | 'traditional';
    tags: string[];
    price?: number;
    status?: 'available' | 'sold';
}