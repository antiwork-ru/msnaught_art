export default {
    name: 'product',
    title: 'Товар',
    type: 'document',
    fields: [
        { name: 'title', title: 'Название', type: 'string' },
        { name: 'description', title: 'Описание', type: 'text' },
        {
            name: 'category',
            title: 'Категория',
            type: 'string',
            options: { list: ['original', 'print'] },
        },
        { name: 'price', title: 'Цена (₽)', type: 'number' },
        { name: 'image', title: 'Изображение', type: 'image', options: { hotspot: true } },
        {
            name: 'status',
            title: 'Статус',
            type: 'string',
            options: { list: ['available', 'sold'] },
            initialValue: 'available',
        },
    ],
};