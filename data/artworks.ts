export interface Artwork {
    id: string;
    title: string;
    src: string;
    category: 'digital' | 'traditional';
    tags: string[];
    price?: number;
    status?: 'available' | 'sold';
}

export const artworks: Artwork[] = [
    {
        id: '1',
        title: 'Шёпот ржавчины',
        src: '/images/work1.jpg',
        category: 'digital',
        tags: ['darkart', 'портрет'],
        price: 15000,
        status: 'available',
    },
    {
        id: '2',
        title: 'Пепел',
        src: '/images/work2.jpg',
        category: 'traditional',
        tags: ['пейзаж', 'хоррор'],
        price: 25000,
        status: 'available',
    },
    {
        id: '3',
        title: 'Индустриальный сон',
        src: '/images/work3.jpg',
        category: 'digital',
        tags: ['darkart', 'индастриал'],
        price: 18000,
        status: 'sold',
    },
    {
        id: '4',
        title: 'Тление',
        src: '/images/work1.jpg', // повтор для демо
        category: 'traditional',
        tags: ['портрет', 'монстр'],
        price: 30000,
        status: 'available',
    },
    {
        id: '5',
        title: 'Закат цвета меди',
        src: '/images/work2.jpg',
        category: 'digital',
        tags: ['пейзаж', 'darkart'],
        price: 12000,
        status: 'available',
    },
    {
        id: '6',
        title: 'Гниль',
        src: '/images/work3.jpg',
        category: 'traditional',
        tags: ['хоррор', 'монстр'],
        price: 22000,
        status: 'available',
    },
];