"use client";

import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
    }),
};

export default function AboutPage() {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"],
    });
    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <div>
            {/* Герой-секция с фоновой картиной */}
            <section
                ref={heroRef}
                className="relative -mt-16 h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden"
            >
                <motion.div
                    className="absolute inset-0 z-0"
                    style={{ y: heroY, opacity: heroOpacity }}
                >
                    <Image
                        src="/images/about-bg.jpg"
                        alt="Фоновая картина"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-decay/70 via-decay/60 to-dark-page/90" />
                </motion.div>

                <div className="relative z-10 text-center px-4 max-w-3xl">
                    <motion.h1
                        className="text-5xl md:text-7xl font-serif text-rust mb-6 tracking-wider"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        Обо мне
                    </motion.h1>
                    <motion.p
                        className="text-xl md:text-2xl text-warm leading-relaxed border-l-4 border-rust/60 pl-6 italic"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 1 }}
                    >
                        «ChatGPT предлагает вот такую: Я исследую эстетику увядания — красоту, рождающуюся на стыке тлена и воспоминаний.»
                    </motion.p>
                </div>
            </section>

            {/* Контент */}
            <div className="bg-dark-page relative z-10 -mt-10">
                <div className="max-w-4xl mx-auto px-4 pb-20">
                    {/* Манифест */}
                    <motion.section
                        className="py-16 border-b border-decay/30"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeInUp}
                        custom={0}
                    >
                        <h2 className="text-3xl font-serif text-rust mb-6">Манифест</h2>
                        <div className="text-warm leading-relaxed text-lg space-y-4">
                            <p>
                                Нужно описать, что тебя привлекает в искусстве, что ты сама любишь этим выражать.
                            </p>
                            <p>
                                Лучше даже побольше.
                            </p>
                        </div>
                    </motion.section>

                    {/* Процесс */}
                    <motion.section
                        className="py-16 border-b border-decay/30"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeInUp}
                        custom={1}
                    >
                        <h2 className="text-3xl font-serif text-rust mb-6">Процесс</h2>
                        <div className="grid md:grid-cols-2 gap-8 items-center">
                            <div className="relative h-64 rounded-xl overflow-hidden border border-decay/30">
                                <Image
                                    src="/images/process-1.jpg"
                                    alt="Процесс работы"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <p className="text-warm leading-relaxed">
                                Тут тебе надо описать процесс своей работы, что ты используешь, какие техники, краски и т.д.
                            </p>
                        </div>
                    </motion.section>

                    {/* Биография */}
                    <motion.section
                        className="py-16 border-b border-decay/30"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeInUp}
                        custom={2}
                    >
                        <h2 className="text-3xl font-serif text-rust mb-6">Биография</h2>
                        <div className="text-warm leading-relaxed space-y-3">
                            <p>
                                Тут тебе можно написать, когда ты родилась и где, как ты начала заниматься искусством.
                            </p>
                            <p>
                                Курсы: свои курсы.
                            </p>
                            <p>
                                Участник выставок: если такие были.
                            </p>
                        </div>
                    </motion.section>

                    {/* Сотрудничество */}
                    <motion.section
                        className="pt-16"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeInUp}
                        custom={3}
                    >
                        <h2 className="text-3xl font-serif text-rust mb-6">Сотрудничество</h2>
                        <div className="text-warm leading-relaxed space-y-3">
                            <p>
                                Открыта для комиссий и коллабораций. Мои работы публиковались в там и там, а также использовались для оформления музыкальных альбомов и книг (например, моих альбомов + ты говорила, что еще где-то)
                            </p>
                            <p>
                                По вопросам сотрудничества:{" "}
                                <a href="mailto:artist@example.com" className="text-rust hover:underline">
                                    artist@example.com
                                </a>
                            </p>
                        </div>
                    </motion.section>
                </div>
            </div>
        </div>
    );
}