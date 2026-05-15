
// import { useState, useMemo, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import GalleryFilter from "@/components/GalleryFilter";
// import TagFilter from "@/components/TagFilter";
// import ArtworkCard from "@/components/ArtworkCard";
// import ImageModal from "@/components/ImageModal";
// import { Artwork } from "@/types";
import { client } from '@/sanity/lib/client';
import GalleryClient from '@/components/GalleryClient';

export const revalidate = 60; // ISR: обновлять не чаще 1 раза в минуту

async function getArtworks() {
    return client.fetch(`*[_type == "artwork"] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    "imageUrl": image.asset->url,
    category,
    tags,
    price,
    status
  }`);
}

export default async function GalleryPage() {
    const artworks = await getArtworks();
    return (
        <div className="pt-20 pb-16 min-h-screen">
            <GalleryClient artworks={artworks} />
        </div>
    );
}
