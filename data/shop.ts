export interface ShopItem {
    id: string;
    title: string;
    description: string;
    price: number; // в рублях
    category: "original" | "print";
    src: string;
    status: "available" | "sold";
}

export interface Service {
    id: string;
    title: string;
    description: string;
    priceRange: string; // например "от 5000 ₽"
}

export const shopItems: ShopItem[] = [
    {
        id: "s1",
        title: "Шёпот ржавчины (оригинал)",
        description: "Холст, масло, 60×80 см. Единственный экземпляр.",
        price: 45000,
        category: "original",
        src: "/images/work1.jpg",
        status: "available",
    },
    {
        id: "s2",
        title: "Индустриальный сон (принт)",
        description: "Высококачественный принт на матовой бумаге, 40×50 см. Тираж 30 экз.",
        price: 3500,
        category: "print",
        src: "/images/work3.jpg",
        status: "available",
    },
    // Добавьте ещё товары
];

export const services: Service[] = [
    {
        id: "c1",
        title: "Портрет в тёмном стиле",
        description:
            "Цифровой портрет по вашему фото в атмосфере тлена и декаданса. Разрешение до 6000×4000 px.",
        priceRange: "от 10000 ₽",
    },
    {
        id: "c2",
        title: "Оформление музыкального альбома",
        description: "Обложка и буклет в жанре тёмного фэнтези/индастриал.",
        priceRange: "от 15000 ₽",
    },
    {
        id: "c3",
        title: "Иллюстрация для книги",
        description: "Чёрно-белая или цветная иллюстрация. Традиционная или цифровая техника.",
        priceRange: "от 8000 ₽",
    },
];