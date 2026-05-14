"use client";

import { motion } from "framer-motion";

interface GalleryFilterProps {
    current: string;
    onFilterChange: (category: string) => void;
}

const filters = [
    { label: "Все", value: "all" },
    { label: "Цифра", value: "digital" },
    { label: "Традиция", value: "traditional" },
];

export default function GalleryFilter({ current, onFilterChange }: GalleryFilterProps) {
    return (
        <div className="flex justify-center gap-4 mb-12">
            {filters.map((filter) => (
                <button
                    key={filter.value}
                    onClick={() => onFilterChange(filter.value)}
                    className={`relative px-6 py-2 text-lg font-serif transition-colors ${current === filter.value
                            ? "text-warm"
                            : "text-warm-dark hover:text-warm"
                        }`}
                >
                    {filter.label}
                    {current === filter.value && (
                        <motion.div
                            layoutId="gallery-underline"
                            className="absolute -bottom-1 left-0 right-0 h-0.5 bg-rust"
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                    )}
                </button>
            ))}
        </div>
    );
}