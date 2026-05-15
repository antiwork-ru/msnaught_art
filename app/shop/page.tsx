import { client } from '@/sanity/lib/client';
import ShopClient from '@/components/ShopClient';

export const revalidate = 60;

async function getProducts() {
    return client.fetch(`*[_type == "product"] | order(_createdAt desc) {
    _id,
    title,
    description,
    category,
    price,
    "imageUrl": image.asset->url,
    status
  }`);
}

async function getServices() {
    return client.fetch(`*[_type == "service"] | order(_createdAt desc) {
    _id,
    title,
    description,
    priceRange,
    "imageUrl": image.asset->url
  }`);
}

export default async function ShopPage() {
    const [products, services] = await Promise.all([getProducts(), getServices()]);
    return (
        <div className="pt-20 pb-16 min-h-screen">
            <ShopClient products={products} services={services} />
        </div>
    );
}