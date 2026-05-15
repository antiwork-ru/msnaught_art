export default {
    name: 'service',
    title: 'Услуга',
    type: 'document',
    fields: [
        { name: 'title', title: 'Название', type: 'string' },
        { name: 'description', title: 'Описание', type: 'text' },
        { name: 'priceRange', title: 'Стоимость (например, "от 5000 ₽")', type: 'string' },
        // { name: 'image', title: 'Изображение', type: 'image', options: { hotspot: true } },
    ],
};