"use client"
import { useEffect, useRef } from 'react';

export default function CustomCursor() {
    const ringRef = useRef(null);
    const dotRef = useRef(null);
    const posRef = useRef({ x: 0, y: 0 });
    const targetRef = useRef({ x: 0, y: 0 });
    const isHovering = useRef(false);

    useEffect(() => {
        // Hide on touch devices
        if ('ontouchstart' in window) return;

        const ring = ringRef.current;
        const dot = dotRef.current;
        if (!ring || !dot) return;

        const onMouseMove = (e) => {
            targetRef.current.x = e.clientX;
            targetRef.current.y = e.clientY;
        };

        const onMouseOver = (e) => {
            const target = e.target;
            if (
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') ||
                target.closest('button') ||
                target.classList.contains('cursor-hover')
            ) {
                isHovering.current = true;
                ring.classList.add('hover');
            }
        };

        const onMouseOut = (e) => {
            const target = e.target;
            if (
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') ||
                target.closest('button') ||
                target.classList.contains('cursor-hover')
            ) {
                isHovering.current = false;
                ring.classList.remove('hover');
            }
        };

        let raf;
        const animate = () => {
            posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.15;
            posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.15;

            ring.style.transform = `translate(${posRef.current.x - 20}px, ${posRef.current.y - 20}px)`;
            dot.style.transform = `translate(${targetRef.current.x - 2}px, ${targetRef.current.y - 2}px)`;

            raf = requestAnimationFrame(animate);
        };

        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseover', onMouseOver);
        document.addEventListener('mouseout', onMouseOut);
        raf = requestAnimationFrame(animate);

        return () => {
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseover', onMouseOver);
            document.removeEventListener('mouseout', onMouseOut);
            cancelAnimationFrame(raf);
        };
    }, []);

    // Don't render on touch devices
    if (typeof window !== 'undefined' && 'ontouchstart' in window) {
        return null;
    }

    return (
        <>
            <div
                ref={ringRef}
                className="custom-cursor hidden lg:block"
                style={{ willChange: 'transform' }}
            >
                <div className="cursor-ring" />
            </div>
            <div
                ref={dotRef}
                className="custom-cursor hidden lg:block"
                style={{ willChange: 'transform' }}
            >
                <div className="cursor-dot" />
            </div>
        </>
    );
}
