// "use client";

// import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
// import Image from "next/image";
// import { Artwork } from "@/data/artworks";
// import { useEffect, useState, useCallback, useRef } from "react";

// interface ArtworkModalProps {
//     artwork: Artwork | null;
//     onClose: () => void;
// }

// export default function ArtworkModal({ artwork, onClose }: ArtworkModalProps) {
//     const prefersReducedMotion = useReducedMotion();
//     const [imageReady, setImageReady] = useState(false);
//     const imgRef = useRef<HTMLImageElement>(null);

//     // 1. При открытии модального окна временно отключаем плавную прокрутку
//     useEffect(() => {
//         if (artwork) {
//             // Сохраняем оригинальное значение
//             const originalScrollBehavior = document.documentElement.style.scrollBehavior;
//             // Принудительно отключаем на время анимации
//             document.documentElement.style.scrollBehavior = "auto";

//             // Восстанавливаем оригинальное значение при размонтировании
//             return () => {
//                 document.documentElement.style.scrollBehavior = originalScrollBehavior;
//             };
//         }
//     }, [artwork]);

//     // Сбрасываем состояние при смене артворка
//     useEffect(() => {
//         if (artwork) {
//             setImageReady(false);
//         }
//     }, [artwork]);

//     // Проверяем, не загрузилось ли изображение мгновенно (из кэша)
//     useEffect(() => {
//         if (imgRef.current?.complete) {
//             handleImageLoad();
//         }
//     }, [artwork]);

//     // Основной обработчик загрузки
//     const handleImageLoad = useCallback(async () => {
//         if (imgRef.current) {
//             try {
//                 await imgRef.current.decode();
//             } catch (error) {
//                 console.error("Ошибка декодирования изображения:", error);
//             } finally {
//                 setImageReady(true);
//             }
//         }
//     }, []);

//     // Мемоизированный обработчик клавиши Escape
//     const handleKey = useCallback(
//         (e: KeyboardEvent) => {
//             if (e.key === "Escape") onClose();
//         },
//         [onClose]
//     );

//     useEffect(() => {
//         window.addEventListener("keydown", handleKey);
//         return () => window.removeEventListener("keydown", handleKey);
//     }, [handleKey]);

//     return (
//         <AnimatePresence>
//             {artwork && (
//                 <motion.div
//                     className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     transition={{ duration: 0.2 }}
//                     onClick={onClose}
//                 >
//                     <motion.div
//                         className="relative max-w-4xl w-full max-h-[90vh] bg-dark-page rounded-lg overflow-hidden shadow-2xl border border-decay/50"
//                         initial={{ scale: 0.9, opacity: 0, y: 20 }}
//                         animate={
//                             prefersReducedMotion
//                                 ? {}
//                                 : imageReady
//                                     ? { scale: 1, opacity: 1, y: 0 }
//                                     : {}
//                         }
//                         exit={{ scale: 0.9, opacity: 0, y: 20 }}
//                         transition={{
//                             type: "tween",
//                             duration: 0.25,
//                             ease: "easeOut",
//                         }}
//                         style={{ willChange: "transform, opacity" }}
//                         onClick={(e) => e.stopPropagation()}
//                     >
//                         {/* Кнопка закрытия */}
//                         <button
//                             onClick={onClose}
//                             className="absolute top-4 right-4 z-10 text-warm hover:text-rust text-3xl leading-none"
//                             aria-label="Закрыть"
//                         >
//                             ✕
//                         </button>

//                         <div className="flex flex-col md:flex-row h-full">
//                             {/* Изображение с рамой */}
//                             <div className="md:w-2/3 relative flex items-center justify-center p-6 bg-decay/20">
//                                 <div className="relative w-full h-80 md:h-[70vh]">
//                                     <div className="absolute -inset-3 border-[12px] border-[#2A1F1F] shadow-[inset_0_0_20px_rgba(0,0,0,0.8),0_0_30px_rgba(184,82,10,0.3)]" />
//                                     <Image
//                                         ref={imgRef}
//                                         src={artwork.src}
//                                         alt={artwork.title}
//                                         fill
//                                         sizes="(max-width: 768px) 100vw, 60vw"
//                                         className="object-contain p-2"
//                                         style={{ filter: "drop-shadow(0 0 10px rgba(0,0,0,0.5))" }}
//                                         priority
//                                         onLoad={handleImageLoad}
//                                     />
//                                 </div>
//                             </div>

//                             {/* Информация о картине */}
//                             <div className="md:w-1/3 p-6 flex flex-col justify-center border-l border-decay/30">
//                                 <h2 className="text-3xl font-serif text-rust mb-2">
//                                     {artwork.title}
//                                 </h2>
//                                 <div className="flex flex-wrap gap-2 mb-4">
//                                     {artwork.tags.map((tag) => (
//                                         <span
//                                             key={tag}
//                                             className="text-xs text-warm bg-decay/50 px-2 py-1 rounded-full"
//                                         >
//                                             #{tag}
//                                         </span>
//                                     ))}
//                                 </div>
//                                 <p className="text-warm-dark text-sm mb-1">
//                                     Рубрика:{" "}
//                                     {artwork.category === "digital"
//                                         ? "Цифровой рисунок"
//                                         : "Традиционная живопись"}
//                                 </p>
//                                 {artwork.price && (
//                                     <p className="text-xl font-bold text-rust mt-4">
//                                         {artwork.price.toLocaleString("ru-RU")} ₽
//                                     </p>
//                                 )}
//                                 {artwork.status === "sold" && (
//                                     <p className="text-rust/60 text-sm italic mt-2">Продано</p>
//                                 )}
//                                 {artwork.status === "available" && (
//                                     <button
//                                         className="mt-6 bg-rust hover:bg-rust-glow text-white px-6 py-2 rounded-full transition-colors self-start"
//                                         onClick={() => alert("Функция покупки появится позже")}
//                                     >
//                                         Купить
//                                     </button>
//                                 )}
//                             </div>
//                         </div>
//                     </motion.div>
//                 </motion.div>
//             )}
//         </AnimatePresence>
//     );
// }