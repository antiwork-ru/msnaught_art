"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GalleryFilter from "@/components/GalleryFilter";
import TagFilter from "@/components/TagFilter";
import ArtworkCard from "@/components/ArtworkCard";
import ArtworkModal from "@/components/ArtworkModal";
import { artworks, Artwork } from "@/data/artworks";
import ImageModal from "@/components/ImageModal";

// Собираем все уникальные теги
const allTags = Array.from(new Set(artworks.flatMap((a) => a.tags))).sort();

export default function GalleryPage() {
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);


    const toggleTag = (tag: string) => {
        setSelectedTags((prev) =>
            prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
        );
    };

    const filteredArtworks = useMemo(() => {
        return artworks.filter((artwork) => {
            const matchesCategory =
                categoryFilter === "all" || artwork.category === categoryFilter;
            const matchesTags =
                selectedTags.length === 0 ||
                selectedTags.every((tag) => artwork.tags.includes(tag));
            return matchesCategory && matchesTags;
        });
    }, [categoryFilter, selectedTags]);

    return (
        <div className="pt-20 pb-16 min-h-screen">
            <div className="max-w-7xl mx-auto px-4">
                <motion.h1
                    className="text-5xl md:text-6xl font-serif text-center text-rust mb-6"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Галерея
                </motion.h1>
                <motion.p
                    className="text-center text-warm-dark mb-8 max-w-2xl mx-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    Погрузитесь в коллекцию работ, где каждая картина — портал в тёмную
                    вселенную.
                </motion.p>

                <GalleryFilter current={categoryFilter} onFilterChange={setCategoryFilter} />
                <TagFilter
                    tags={allTags}
                    selectedTags={selectedTags}
                    onTagToggle={toggleTag}
                />

                {/* Сетка картин */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredArtworks.map((artwork, index) => (
                            <ArtworkCard
                                key={artwork.id}
                                artwork={artwork}
                                index={index}
                                onSelect={setSelectedArtwork}
                            />
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            <ImageModal
                src={selectedArtwork?.src || ""}
                alt={selectedArtwork?.title || ""}
                title={selectedArtwork?.title}
                tags={selectedArtwork?.tags}
                category={selectedArtwork?.category}
                price={selectedArtwork?.price}
                status={selectedArtwork?.status}
                onClose={() => setSelectedArtwork(null)}
            />
        </div>
    );
}