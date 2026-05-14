"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { shopItems, services, ShopItem } from "@/data/shop";
import { useState } from "react";
import ImageModal from "@/components/ImageModal";

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.5 },
    }),
};

export default function ShopPage() {
    const [filter, setFilter] = useState<"all" | "original" | "print">("all");
    const [selectedItem, setSelectedItem] = useState<ShopItem | null>(null);

    const filteredItems = shopItems.filter((item) =>
        filter === "all" ? true : item.category === filter
    );

    const handleBuy = (item: ShopItem) => {
        const message = encodeURIComponent(
            `Здравствуйте! Интересует "${item.title}" (${item.price} ₽).`
        );
        window.open(`https://t.me/yourusername?text=${message}`, "_blank");
    };

    return (
        <div className="pt-20 pb-16 min-h-screen">
            <div className="max-w-7xl mx-auto px-4">
                <motion.h1
                    className="text-5xl md:text-6xl font-serif text-center text-rust mb-6"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Магазин
                </motion.h1>
                <motion.p
                    className="text-center text-warm-dark mb-12 max-w-2xl mx-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    Приобретите оригиналы или принты, а также закажите картину в моём стиле.
                </motion.p>

                <div className="flex justify-center gap-4 mb-12">
                    {["all", "original", "print"].map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat as typeof filter)}
                            className={`px-6 py-2 text-lg font-serif transition-colors ${filter === cat
                                    ? "text-warm border-b-2 border-rust"
                                    : "text-warm-dark hover:text-warm"
                                }`}
                        >
                            {cat === "all" ? "Все товары" : cat === "original" ? "Оригиналы" : "Принты"}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {filteredItems.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            custom={idx}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={fadeInUp}
                            className="bg-decay/10 rounded-xl overflow-hidden border border-decay/20 hover:border-rust/30 transition-colors"
                        >
                            <div
                                className="relative h-64 cursor-pointer"
                                onClick={() => setSelectedItem(item)}
                            >
                                <Image
                                    src={item.src}
                                    alt={item.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover"
                                />
                                {item.status === "sold" && (
                                    <div className="absolute top-4 right-4 bg-rust/80 text-white text-xs px-3 py-1 rounded-full">
                                        Продано
                                    </div>
                                )}
                            </div>
                            <div className="p-4">
                                <h3 className="text-xl font-serif text-rust mb-2">{item.title}</h3>
                                <p className="text-warm-dark text-sm mb-3">{item.description}</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-2xl font-bold text-rust">
                                        {item.price.toLocaleString("ru-RU")} ₽
                                    </span>
                                    {item.status === "available" ? (
                                        <button
                                            onClick={() => handleBuy(item)}
                                            className="bg-rust hover:bg-rust-glow text-white px-4 py-2 rounded-full transition-colors text-sm"
                                        >
                                            Купить
                                        </button>
                                    ) : (
                                        <span className="text-warm-dark italic text-sm">Нет в наличии</span>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Услуги */}
                <motion.h2
                    className="text-4xl font-serif text-center text-rust mb-12"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Услуги (комиссии)
                </motion.h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, idx) => (
                        <motion.div
                            key={service.id}
                            custom={idx}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={fadeInUp}
                            className="bg-decay/10 p-6 rounded-xl border border-decay/20"
                        >
                            <h3 className="text-2xl font-serif text-rust mb-3">{service.title}</h3>
                            <p className="text-warm-dark mb-4">{service.description}</p>
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-bold text-rust">{service.priceRange}</span>
                                <a
                                    href="https://t.me/yourusername"
                                    className="text-rust border border-rust px-4 py-2 rounded-full hover:bg-rust hover:text-white transition-colors text-sm"
                                >
                                    Заказать
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <ImageModal
                src={selectedItem?.src || ""}
                alt={selectedItem?.title || ""}
                title={selectedItem?.title}
                category={selectedItem?.category}
                price={selectedItem?.price}
                status={selectedItem?.status}
                onClose={() => setSelectedItem(null)}
                onBuy={() => selectedItem && handleBuy(selectedItem)}
            />
        </div>
    );
}