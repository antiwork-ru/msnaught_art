"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-dark-page/80 backdrop-blur-md border-b border-decay/50">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
                <Link
                    href="/"
                    className="text-2xl font-serif text-rust hover:text-rust-glow transition-colors"
                >
                    Тлен.
                </Link>

                {/* Десктопная навигация */}
                <div className="hidden md:flex items-center space-x-8">
                    <Link
                        href="/gallery"
                        className="text-warm hover:text-rust transition-colors"
                    >
                        Галерея
                    </Link>
                    <Link
                        href="/shop"
                        className="text-warm hover:text-rust transition-colors"
                    >
                        Магазин
                    </Link>
                    <Link
                        href="/about"
                        className="text-warm hover:text-rust transition-colors"
                    >
                        О художнике
                    </Link>
                    <Link
                        href="/#contact"
                        className="text-rust border border-rust px-4 py-1 rounded-full hover:bg-rust hover:text-white transition"
                    >
                        Связаться
                    </Link>
                </div>

                {/* Гамбургер */}
                <button
                    className="md:hidden text-warm hover:text-rust transition-colors"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Меню"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-6 h-6"
                    >
                        {mobileMenuOpen ? (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        ) : (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        )}
                    </svg>
                </button>
            </nav>

            {/* Мобильное меню */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="md:hidden bg-dark-page/95 backdrop-blur-md border-b border-decay/50 overflow-hidden"
                    >
                        <div className="flex flex-col items-center py-4 space-y-4">
                            <Link
                                href="/gallery"
                                className="text-warm hover:text-rust transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Галерея
                            </Link>
                            <Link
                                href="/shop"
                                className="text-warm hover:text-rust transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Магазин
                            </Link>
                            <Link
                                href="/about"
                                className="text-warm hover:text-rust transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                О художнике
                            </Link>
                            <Link
                                href="/#contact"
                                className="text-rust border border-rust px-6 py-2 rounded-full hover:bg-rust hover:text-white transition"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Связаться
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}