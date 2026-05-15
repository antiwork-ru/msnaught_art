"use client";

import { useState, useRef } from "react";

export default function AmbientSound() {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const toggle = () => {
        if (!audioRef.current) {
            audioRef.current = new Audio("/audio/black_is_back.mp3");
            audioRef.current.loop = true;
            audioRef.current.volume = 0.3;
        }
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch((err) => console.warn("Audio play failed:", err));
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <button
            onClick={toggle}
            className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-decay/80 border border-rust/50 flex items-center justify-center text-warm hover:text-rust hover:border-rust transition-colors backdrop-blur-sm shadow-lg hover:shadow-[0_0_15px_rgba(184,82,10,0.5)]"
            title={isPlaying ? "Выключить эмбиент" : "Включить эмбиент"}
        >
            {isPlaying ? (
                // Иконка динамика (звук включен)
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M11.553 3.064A.75.75 0 0112 3.75v16.5a.75.75 0 01-1.255.555L5.46 16H2.75A.75.75 0 012 15.25v-6.5A.75.75 0 012.75 8H5.46l5.285-4.805a.75.75 0 01.808-.131zM15.97 8.72a.75.75 0 011.06 0 5.5 5.5 0 010 7.78.75.75 0 11-1.06-1.06 4 4 0 000-5.66.75.75 0 010-1.06zm2.12-2.12a.75.75 0 011.06 0 8.5 8.5 0 010 12.02.75.75 0 11-1.06-1.06 7 7 0 000-9.9.75.75 0 010-1.06z" />
                </svg>
            ) : (
                // Иконка динамика с крестиком (выключен)
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M11.553 3.064A.75.75 0 0112 3.75v16.5a.75.75 0 01-1.255.555L5.46 16H2.75A.75.75 0 012 15.25v-6.5A.75.75 0 012.75 8H5.46l5.285-4.805a.75.75 0 01.808-.131zM17.03 8.72a.75.75 0 010 1.06L15.78 11l1.25 1.22a.75.75 0 11-1.06 1.06L14.72 12l-1.22 1.25a.75.75 0 11-1.06-1.06l1.25-1.22-1.25-1.22a.75.75 0 111.06-1.06l1.22 1.25 1.22-1.25a.75.75 0 011.06 0z" />
                </svg>
            )}
        </button>
    );
}