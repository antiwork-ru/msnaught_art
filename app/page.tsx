"use client";

import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const featuredWorks = [
    { id: 1, src: "/images/work1.jpg", alt: "Цифровой рисунок 1", tag: "традиция" },
    { id: 2, src: "/images/work2.jpg", alt: "Традиционная картина 1", tag: "традиция" },
    { id: 3, src: "/images/work3.jpg", alt: "Цифровой рисунок 2", tag: "цифра" },
  ];

  return (
    <div className="overflow-hidden">
      {/* Герой-секция с параллаксом */}
      <section
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Фоновое изображение с параллаксом */}
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY, opacity: heroOpacity }}>
          <Image
            src="/images/hero-bg.jpg"
            alt="Фоновое изображение"
            fill
            className="object-cover object-[10%_center] md:object-center sm:object-right"
            // Объяснение className:
            // object-cover - сохраняет пропорции
            // object-center - по умолчанию (на десктопе)
            // sm:object-right - смещает вправо на мобильных/планшетах (sm)
            priority
          />
          {/* Дополнительное затемнение для сохранения читаемости текста */}
          <div className="absolute inset-0 bg-decay/70" />
        </motion.div>
        <div className="relative z-10 text-center px-4">
          <motion.h1
            className="text-6xl md:text-9xl font-serif text-rust mb-6 tracking-wider"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            MsNaught
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-warm max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Погрузитесь в мой мир мрачной эстетики.
          </motion.p>
          <motion.div
            className="mt-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <a
              href="#gallery"
              className="inline-block border border-rust text-rust px-8 py-3 rounded-full hover:bg-rust hover:text-white transition-colors text-lg"
            >
              Смотреть работы
            </a>
          </motion.div>
        </div>
      </section>

      {/* Секция "О художнике" */}
      <section className="relative py-24 pb-12 sm:pb-24 border-t border-rust/30 bg-gradient-to-b from-dark-page to-decay/10 overflow-hidden">
        {/* Декоративное пятно */}
        <div className="absolute -right-20 top-10 w-72 h-72 bg-rust/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Портрет */}
            <motion.div
              className="relative w-64 h-64 lg:w-80 lg:h-80 shrink-0"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
              custom={0}
            >
              {/* Рама */}
              <div className="absolute -inset-2 border-[8px] border-[#2A1F1F] shadow-[inset_0_0_15px_rgba(0,0,0,0.6),0_0_25px_rgba(184,82,10,0.3)]">
                <Image
                  src="/images/artist.jpg"
                  alt="Художник"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 256px, 320px"
                />
              </div>
              {/* Подпись */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-dark-page border border-rust/50 px-4 py-1 rounded-full">
                <span className="text-rust text-sm font-serif tracking-wider">MsNaught</span>
              </div>
            </motion.div>

            {/* Текст */}
            <motion.div
              className="lg:w-2/3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
              custom={1}
            >
              <h2 className="text-4xl font-serif text-rust mb-6">Обо мне</h2>
              <div className="prose prose-invert text-warm leading-relaxed text-lg space-y-4">
                <p className="text-xl font-serif italic text-warm-dark border-l-4 border-rust/60 pl-4">
                  «Какая-нибудь твоя любимая мрачная цитата.»
                </p>
                <p>
                  MsNaught (либо Катя, Екатерина, как ты себя позиционируешь) — твоё описание.
                </p>
              </div>
              <a
                href="/about"
                className="inline-flex items-center mt-6 text-rust hover:text-rust-glow transition-colors text-lg group"
              >
                Узнать больше
                <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Галерея превью */}
      <section id="gallery" className="py-12 bg-dark-page/80">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            className="text-4xl font-serif text-rust mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            custom={0}
          >
            Галерея
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredWorks.map((work, index) => (
              <motion.div
                key={work.id}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeInUp}
                custom={index + 1}
              >
                <Image
                  src={work.src}
                  alt={work.alt}
                  width={500}
                  height={500}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-decay/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-warm text-sm font-medium uppercase tracking-wider">
                    {work.tag}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a
              href="/gallery"
              className="inline-block border border-rust text-rust px-8 py-3 rounded-full hover:bg-rust hover:text-white transition-colors"
            >
              Вся галерея
            </a>
          </div>
        </div>
      </section>

      {/* Услуги и товары превью */}
      <section className="relative py-12 border-t border-rust/30 bg-gradient-to-b from-dark-page/50 via-dark-page to-dark-page/80">
        {/* Декоративное размытое пятно */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-rust/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            className="text-4xl font-serif text-rust mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            custom={0}
          >
            Услуги и товары
          </motion.h2>

          <div className="flex flex-col md:flex-row gap-8 justify-center items-start">
            {/* Комиссии */}
            <motion.div
              className="relative w-full md:w-1/2 aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer border border-decay/30 hover:border-rust/50 transition-all duration-500 shadow-lg hover:shadow-[0_0_40px_rgba(184,82,10,0.3)]"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              custom={1}
            >
              {/* ССЫЛКА НА ВЕСЬ БЛОК */}
              <a href="/shop" className="absolute inset-0 z-10" aria-label="Комиссии">
                <Image
                  src="/images/commissions-bg.jpg"
                  alt="Комиссии"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-decay/90 via-decay/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                  <h3 className="text-3xl font-serif text-rust mb-2">Заказы</h3>
                  <p className="text-warm mb-4 text-sm">
                    Принимаю заказы на иллюстрации, портреты, оформление альбомов в собственной эстетике.
                  </p>
                  {/* Кнопка "Подробнее" переписана в span, так как ссылка уже есть выше */}
                  <span className="inline-flex items-center text-rust hover:text-rust-glow transition-colors">
                    Подробнее <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </a>
            </motion.div>


            {/* Оригиналы и принты */}
            <motion.div
              className="relative w-full md:w-1/2 aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer border border-decay/30 hover:border-rust/50 transition-all duration-500 shadow-lg hover:shadow-[0_0_40px_rgba(184,82,10,0.3)]"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              custom={2}
            >
              <Image
                src="/images/originals-bg.jpg"
                alt="Оригиналы и принты"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-decay/90 via-decay/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                <h3 className="text-3xl font-serif text-rust mb-2">Оригиналы и принты</h3>
                <p className="text-warm mb-4 text-sm">
                  Приобрести готовые работы в единственном экземпляре или качественные принты.
                </p>
                <a
                  href="/shop"
                  className="inline-flex items-center text-rust hover:text-rust-glow transition-colors"
                >
                  Смотреть
                  <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Контакты */}
      <section
        id="contact"
        className="relative py-12 bg-gradient-to-b from-dark-page via-dark-page/95 to-decay/20 border-t-2 border-rust/30 border-b-2 border-rust/20 shadow-[inset_0_0_30px_rgba(0,0,0,0.3)]"
      >
        {/* Декоративный элемент: размытый круг в фоне */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-rust/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-2xl mx-auto px-4 text-center">
          <motion.h2
            className="text-4xl font-serif text-rust mb-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            custom={0}
          >
            Свяжитесь со мной
          </motion.h2>
          <motion.p
            className="text-warm mb-6 text-lg leading-relaxed"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            custom={1}
          >
            На случай, если у вас возникнут какие-либо вопросы.
          </motion.p>
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            custom={2}
          >
            <a
              href="https://t.me/yourusername"
              className="bg-rust hover:bg-rust-glow text-white px-8 py-3 rounded-full transition-all hover:shadow-[0_0_20px_rgba(184,82,10,0.6)]"
            >
              Telegram
            </a>
            <a
              href="https://vk.com/yourusername"
              className="border border-rust text-rust px-8 py-3 rounded-full hover:bg-rust hover:text-white transition-all hover:shadow-[0_0_20px_rgba(184,82,10,0.4)]"
            >
              VK
            </a>
            <a
              href="mailto:artist@example.com"
              className="border border-rust text-rust px-8 py-3 rounded-full hover:border-warm-dark hover:bg-warm-dark hover:text-white transition-all hover:shadow-[0_0_20px_rgba(197,195,196,0.3)]"
            >
              Email
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}