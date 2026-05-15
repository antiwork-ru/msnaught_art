"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const posRef = useRef({ x: -100, y: -100 });
    const rafRef = useRef<number>(0);
    const [visible, setVisible] = useState(false);

    // Скрываем системный курсор глобально
    useEffect(() => {
        const style = document.createElement("style");
        style.innerHTML = `* { cursor: none !important; }`;
        document.head.appendChild(style);
        return () => {
            document.head.removeChild(style);
        };
    }, []);

    useEffect(() => {
        const move = (e: MouseEvent) => {
            posRef.current = { x: e.clientX, y: e.clientY };
            setVisible(prev => prev ? prev : true);
        };
        const leave = () => setVisible(false);
        const enter = () => setVisible(true);

        window.addEventListener("mousemove", move);
        document.body.addEventListener("mouseleave", leave);
        document.body.addEventListener("mouseenter", enter);

        // Цикл анимации: обновляем позицию на каждом кадре
        const animate = () => {
            if (cursorRef.current && visible) {
                cursorRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
            }
            rafRef.current = requestAnimationFrame(animate);
        };
        rafRef.current = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(rafRef.current);
            window.removeEventListener("mousemove", move);
            document.body.removeEventListener("mouseleave", leave);
            document.body.removeEventListener("mouseenter", enter);
        };
    }, [visible]);

    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 pointer-events-none z-[100] transition-opacity duration-100 will-change-transform"
            style={{
                opacity: visible ? 1 : 0,
                // Смещаем на -4px (горячая точка) чтобы кончик был точно под курсором
                transform: 'translate3d(-4px, -4px, 0)',
            }}
        >
            <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]"
            >
                {/* Стандартная форма стрелки-указателя Windows (левый верхний угол SVG = горячая точка) */}
                <path
                    d="M 4.5 2.5 L 18.5 16.5 L 13.5 16.5 L 11.5 20.5 L 9.5 16.5 L 4.5 16.5 Z"
                    fill="#B85A0A"       // ржавый цвет заливки
                    stroke="#4A2500"     // тёмно-ржавая обводка
                    strokeWidth="1.8"    // чуть жирнее
                    strokeLinejoin="round"
                />
            </svg>
        </div>
    );
}