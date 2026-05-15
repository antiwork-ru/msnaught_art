import { client } from '@/sanity/lib/client';
import { NextResponse } from 'next/server';

export async function GET() {
    const query = `*[_type == "service"] | order(_createdAt desc) {
    _id,
    title,
    description,
    priceRange,
    "imageUrl": image.asset->url
  }`;
    const services = await client.fetch(query);
    return NextResponse.json(services);
}