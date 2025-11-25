'use client';

import React, { useLayoutEffect, useRef } from 'react';
import styles from './style.module.css';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Intro() {
    const background = useRef<HTMLDivElement | null>(null);
    const introImage = useRef<HTMLDivElement | null>(null);

    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const timeline = gsap.timeline({
            scrollTrigger: {
                trigger: document.documentElement,
                scrub: true,
                start: "top top",
                end: "+=500px",
            },
        });

        if (background.current) {
            timeline.from(background.current, { clipPath: `inset(15%)` });
        }

        if (introImage.current) {
            timeline.to(introImage.current, { height: "200px" }, 0);
        }
    }, []);

    return (
        <div className={styles.homeHeader}>
            <div className={styles.backgroundImage} ref={background}>
                <Image 
                    src={'/background.jpeg'}
                    fill
                    alt="background image"
                    priority
                />
            </div>
            <div className={styles.intro}>
                <div 
                    ref={introImage} 
                    data-scroll 
                    data-scroll-speed="0.3" 
                    className={styles.introImage}
                >
                    <Image
                        src={'/intro.png'}
                        alt="intro image"
                        fill
                        priority
                    />
                </div>
                <h1 data-scroll data-scroll-speed="0.7">SMOOTH SCROLL</h1>
            </div>
        </div>
    );
}
