"use client";

import { motion } from "framer-motion";

interface TagFilterProps {
    tags: string[];
    selectedTags: string[];
    onTagToggle: (tag: string) => void;
}

export default function TagFilter({ tags, selectedTags, onTagToggle }: TagFilterProps) {
    return (
        <div className="flex flex-wrap justify-center gap-2 mb-8">
            {tags.map((tag) => {
                const isActive = selectedTags.includes(tag);
                return (
                    <motion.button
                        key={tag}
                        onClick={() => onTagToggle(tag)}
                        className={`px-3 py-1 text-sm rounded-full border transition-colors ${isActive
                                ? "bg-rust border-rust text-white"
                                : "border-decay/50 text-warm-dark hover:border-rust/50"
                            }`}
                        whileTap={{ scale: 0.95 }}
                        layout
                    >
                        #{tag}
                    </motion.button>
                );
            })}
        </div>
    );
}