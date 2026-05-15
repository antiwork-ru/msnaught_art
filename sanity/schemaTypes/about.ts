export default {
    name: 'about',
    title: 'About',
    type: 'document',
    fields: [
        { name: 'title', title: 'Title', type: 'string' },
        { name: 'manifesto', title: 'Manifesto', type: 'array', of: [{ type: 'block' }] },
        { name: 'processImage', title: 'Process Image', type: 'image' },
        { name: 'processDescription', title: 'Process Description', type: 'text' },
        { name: 'bio', title: 'Biography', type: 'array', of: [{ type: 'block' }] },
        { name: 'collaboration', title: 'Collaboration', type: 'text' },
        { name: 'contactEmail', title: 'Contact Email', type: 'string' },
    ],
};