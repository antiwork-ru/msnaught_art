"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { Artwork } from "@/data/artworks";

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
    }),
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } },
};

interface ArtworkCardProps {
    artwork: Artwork;
    index: number;
    onSelect: (artwork: Artwork) => void;
}

export default function ArtworkCard({ artwork, index, onSelect }: ArtworkCardProps) {
    return (
        <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            custom={index}
            className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow cursor-pointer bg-decay/10"
            onClick={() => onSelect(artwork)}
        >
            <div className="relative w-full h-72">
                <Image
                    src={artwork.src}
                    alt={artwork.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-decay/90 via-decay/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-lg font-serif text-rust mb-1">{artwork.title}</h3>
                <div className="flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {artwork.tags.map((tag) => (
                        <span
                            key={tag}
                            className="text-xs text-warm bg-decay/50 px-2 py-0.5 rounded-full"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>
            </div>
            {artwork.status === 'sold' && (
                <div className="absolute top-4 right-4 bg-rust/80 text-white text-xs px-3 py-1 rounded-full">
                    Продано
                </div>
            )}
        </motion.div>
    );
}