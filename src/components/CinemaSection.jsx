import React, { useState, useRef } from 'react';
import YouTube from 'react-youtube';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const CinemaSection = () => {
    const videoIds = ['zlpxdkZKoNI', 'KVoKvLO4fSM', 'pyGPnrldSxc'];
    const [currentIndex, setCurrentIndex] = useState(0);
    const playerRef = useRef(null);
    const sectionRef = useRef(null);

    const opts = {
        height: '100%',
        width: '100%',
        playerVars: {
            autoplay: 0, // Estrictamente desactivado
            controls: 1,
            modestbranding: 1,
            rel: 0,
            origin: typeof window !== 'undefined' ? window.location.origin : '',
        },
    };

    // Función para pausar al salir (opcional, muy recomendado para UX)
    const pauseVideo = () => {
        if (playerRef.current && typeof playerRef.current.pauseVideo === 'function') {
            playerRef.current.pauseVideo();
        }
    };

    const onReady = (event) => {
        playerRef.current = event.target;
    };

    const onVideoEnd = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % videoIds.length);
    };

    useGSAP(() => {
        // Solo usamos ScrollTrigger para pausar si el usuario se va, 
        // pero NO para dar play automáticamente.
        ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 20%",
            onLeave: pauseVideo,
            onLeaveBack: pauseVideo,
        });

        // Mantenemos la animación de entrada visual
        gsap.from(".cinema-container", {
            y: 30,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 85%",
            }
        });
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} className="cinema-section">
            <style>{`
                .cinema-section {
                    padding: 80px 0;
                    background: #000;
                    display: flex;
                    justify-content: center;
                    width: 100%;
                }

                .cinema-container {
                    width: 90%;
                    max-width: 1500px;
                    aspect-ratio: 16 / 9;
                    background: #111;
                    border-radius: 12px; 
                    overflow: hidden;
                    border: 0.5px solid rgba(212, 175, 55, 0.2);
                    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.9);
                    position: relative;
                }

                .video-player-wrapper {
                    width: 100%;
                    height: 100%;
                }

                .video-player-wrapper iframe {
                    border-radius: 12px;
                }
            `}</style>

            <div className="cinema-container">
                <YouTube
                    key={currentIndex}
                    videoId={videoIds[currentIndex]}
                    opts={opts}
                    onReady={onReady}
                    onEnd={onVideoEnd}
                    className="video-player-wrapper"
                />
            </div>
        </section>
    );
};

export default CinemaSection;