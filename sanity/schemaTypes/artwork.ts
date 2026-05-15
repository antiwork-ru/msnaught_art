export default {
    name: 'artwork',
    title: 'Artwork',
    type: 'document',
    fields: [
        { name: 'title', title: 'Title', type: 'string' },
        { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title', maxLength: 96 } },
        { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
        { name: 'category', title: 'Category', type: 'string', options: { list: ['digital', 'traditional'] } },
        { name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] },
        { name: 'price', title: 'Price', type: 'number' },
        { name: 'status', title: 'Status', type: 'string', options: { list: ['available', 'sold'] } },
    ],
};