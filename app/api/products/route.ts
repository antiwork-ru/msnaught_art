import { client } from '@/sanity/lib/client';
import { NextResponse } from 'next/server';

export async function GET() {
    const query = `*[_type == "product"] | order(_createdAt desc) {
    _id,
    title,
    description,
    category,
    price,
    "imageUrl": image.asset->url,
    status
  }`;
    const products = await client.fetch(query);
    return NextResponse.json(products);
}