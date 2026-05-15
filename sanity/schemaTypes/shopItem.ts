export default {
    name: 'shopItem',
    title: 'Shop Item',
    type: 'document',
    fields: [
        { name: 'title', title: 'Title', type: 'string' },
        { name: 'description', title: 'Description', type: 'text' },
        { name: 'price', title: 'Price', type: 'number' },
        { name: 'category', title: 'Category', type: 'string', options: { list: ['original', 'print'] } },
        { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
        { name: 'status', title: 'Status', type: 'string', options: { list: ['available', 'sold'] } },
    ],
};