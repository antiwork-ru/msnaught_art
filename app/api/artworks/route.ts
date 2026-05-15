// src/app/api/artworks/route.ts
import { client } from "@/sanity/lib/client";
import { NextResponse } from "next/server";

export async function GET() {
    const query = `*[_type == "artwork"] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    "imageUrl": image.asset->url,
    category,
    tags,
    price,
    status
  }`;
    const artworks = await client.fetch(query);
    return NextResponse.json(artworks);
}