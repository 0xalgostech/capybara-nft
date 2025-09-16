import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { gsap } from 'gsap';



interface ParentNFTRevealProps {
    parentImageUrl?: string;
    parentName?: string;
    onClose: () => void;
}

const placeholderImage = "https://res.cloudinary.com/seyi-codes/image/upload/v1746328608/mint_helkqs.png"
const backgroundGif = "https://res.cloudinary.com/seyi-codes/image/upload/v1746328753/backgroundGif_kpognw.gif"
const calm = "https://res.cloudinary.com/seyi-codes/video/upload/v1746328817/calm_uuqpyr.mp3"
const ParentNFTReveal: React.FC<ParentNFTRevealProps> = ({
    parentImageUrl = "https://res.cloudinary.com/seyi-codes/image/upload/v1746328244/KingErebus_dmweav.png",
    parentName = 'Unknown Parent',
    onClose,
}) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const rippleRefs = useRef<HTMLDivElement[]>([]);
    const particlesRef = useRef<HTMLDivElement[]>([]);
    const glowRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const backgroundGlowRef = useRef<HTMLDivElement>(null);
    const flareRefs = useRef<HTMLDivElement[]>([]);
    const sparkleRefs = useRef<HTMLDivElement[]>([]);
    const trailRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const gifRef = useRef<HTMLImageElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [showGif, setShowGif] = useState(true);
    const [gifError, setGifError] = useState(false);

    useEffect(() => {
        console.log('ParentNFTReveal mounted', { browser: navigator.userAgent });
        console.log('Props:', { parentImageUrl, parentName });

        if (!cardRef.current || !containerRef.current) {
            console.error('Card or container ref is null');
            return;
        }

        // Initialize Audio
        audioRef.current = new Audio(calm);
        audioRef.current.volume = 0;
        audioRef.current.play().catch((error) => {
            console.warn('Audio playback failed:', error.message);
        });
        gsap.to(audioRef.current, {
            volume: 0.5,
            duration: 0.3,
            ease: 'power2.in',
        });

        // GSAP Animation Timeline
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // Initial Setup
        gsap.set(cardRef.current, { scale: 0.2, opacity: 0, rotationY: 180, z: -500, rotationX: 0, rotationZ: 0 });
        gsap.set(rippleRefs.current, { scale: 0, opacity: 0.6 });
        gsap.set(glowRef.current, { opacity: 0 });
        gsap.set(textRef.current, { opacity: 0, y: 30 });
        gsap.set(particlesRef.current, { scale: 0, opacity: 0 });
        gsap.set(backgroundGlowRef.current, { scale: 0, opacity: 0 });
        gsap.set(flareRefs.current, { scale: 0, opacity: 0 });
        gsap.set(sparkleRefs.current, { opacity: 0 });
        gsap.set(trailRef.current, { scale: 0, opacity: 0 });
        gsap.set(closeButtonRef.current, { scale: 1, opacity: 1, rotation: 0, translateZ: 30 });

        // Animation Sequence
        if (showGif && gifRef.current) {
            gsap.set(gifRef.current, { opacity: 1 });
            gsap.to(gifRef.current, {
                opacity: 0,
                duration: 2,
                delay: 0.5,
                ease: 'power2.out',
                onComplete: () => setShowGif(false),
            });
        }

        tl
            // Phase 1: Background and Ripples (0-2s)
            .to(backgroundGlowRef.current, {
                scale: 4,
                opacity: 0.4,
                background: 'radial-gradient(circle, rgba(79,172,254,0.3), rgba(157,113,234,0.2), transparent)',
                duration: 2.5,
                ease: 'power2.inOut',
                repeat: 1,
                yoyo: true,
            })
            .to(
                rippleRefs.current,
                {
                    scale: 20,
                    opacity: 0,
                    rotation: () => gsap.utils.random(-30, 30),
                    duration: 2.2,
                    stagger: 0.3,
                    ease: 'power2.inOut',
                },
                '-=2.5'
            )
            // Phase 2: Card Reveal with 3D Flip and Trail (2-4s)
            .to(
                trailRef.current,
                {
                    scale: 1,
                    opacity: 0.8,
                    duration: 0.8,
                    ease: 'power2.out',
                },
                '-=2'
            )
            .to(
                trailRef.current,
                {
                    scale: 0,
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.in',
                },
                '-=1.2'
            )
            .fromTo(
                cardRef.current,
                { scale: 0.2, opacity: 0, rotationY: 180, z: -500, rotationX: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    rotationY: 0,
                    z: 50,
                    rotationX: 0,
                    boxShadow: '0 0 50px rgba(79,172,254,0.9)',
                    duration: 2,
                    ease: 'back.out(1.5)',
                },
                '-=1.8'
            )
            .to(
                glowRef.current,
                {
                    opacity: 1,
                    background: 'linear-gradient(45deg, #4facfe, #9d71ea, #ffffff)',
                    duration: 1.5,
                    repeat: 2,
                    yoyo: true,
                    ease: 'sine.inOut',
                },
                '-=1.5'
            )
            // Phase 3: Particles, Flares, and Text (4-6s)
            .to(
                particlesRef.current,
                {
                    scale: 1,
                    opacity: 0.8,
                    stagger: 0.02,
                    duration: 1.5,
                    ease: 'power2.out',
                    onComplete: () => {
                        gsap.to(particlesRef.current, {
                            opacity: 0,
                            x: () => gsap.utils.random(-200, 200),
                            y: () => gsap.utils.random(-200, 200),
                            rotation: () => gsap.utils.random(-720, 720),
                            duration: 2,
                            stagger: 0.02,
                            ease: 'power1.in',
                        });
                    },
                },
                '-=1.5'
            )
            .to(
                flareRefs.current,
                {
                    scale: 2,
                    opacity: 0.6,
                    rotate: () => gsap.utils.random(-360, 360),
                    background: 'linear-gradient(to bottom, #4facfe, #9d71ea)',
                    duration: 1.5,
                    stagger: 0.2,
                    ease: 'power2.out',
                    onComplete: () => {
                        gsap.to(flareRefs.current, {
                            opacity: 0,
                            duration: 1,
                            ease: 'power1.in',
                        });
                    },
                },
                '-=1.5'
            )
            .to(
                textRef.current,
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    stagger: 0.1,
                    ease: 'power3.out',
                    textShadow: '0 0 15px rgba(79,172,254,0.9), 0 0 30px rgba(157,113,234,0.7)',
                },
                '-=1'
            )
            .to(
                sparkleRefs.current,
                {
                    opacity: 1,
                    scale: 1.3,
                    duration: 1,
                    stagger: 0.1,
                    ease: 'power2.out',
                    onComplete: () => {
                        gsap.to(sparkleRefs.current, {
                            opacity: 0.3,
                            scale: 0.8,
                            duration: 1.5,
                            repeat: -1,
                            yoyo: true,
                            stagger: 0.1,
                            ease: 'sine.inOut',
                        });
                    },
                },
                '-=1'
            )
            // Phase 4: Idle Glow Loop (6s+)
            .to(
                glowRef.current,
                {
                    opacity: 0.5,
                    duration: 2,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                },
                '-=1'
            );

        // Mouse Tracking for 3D Tilt Effect
        const setCardTransform = gsap.quickSetter(cardRef.current, 'css');
        const setButtonTransform = gsap.quickSetter(closeButtonRef.current, 'css');
        let isHovering = false;

        const handleMouseMove = (e: MouseEvent) => {
            if (!cardRef.current || !containerRef.current) return;
            isHovering = true;

            const rect = containerRef.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            // Calculate mouse position relative to card center
            const mouseX = e.clientX - centerX;
            const mouseY = e.clientY - centerY;

            // Normalize tilt angles (max 20 degrees)
            const maxTilt = 20;
            const tiltX = -(mouseY / (rect.height / 2)) * maxTilt;
            const tiltY = (mouseX / (rect.width / 2)) * maxTilt;

            // Dynamic Z-depth
            const distance = Math.sqrt(mouseX ** 2 + mouseY ** 2);
            const maxDistance = Math.sqrt((rect.width / 2) ** 2 + (rect.height / 2) ** 2);
            const zDepth = 50 + (1 - distance / maxDistance) * 20;

            // Apply card transform
            setCardTransform({
                rotateX: tiltX,
                rotateY: tiltY,
                translateZ: zDepth,
                transformPerspective: 1000,
            });

            // Minimal tilt for close button to keep it stable
            setButtonTransform({
                rotateX: tiltX * 0.2,
                rotateY: tiltY * 0.2,
                translateZ: 30 + zDepth * 0.1,
            });
        };

        const handleMouseLeave = () => {
            if (!cardRef.current || !closeButtonRef.current) return;
            isHovering = false;

            // Smoothly reset
            gsap.to(cardRef.current, {
                rotateX: 0,
                rotateY: 0,
                translateZ: 50,
                duration: 0.6,
                ease: 'elastic.out(1, 0.5)',
            });
            gsap.to(closeButtonRef.current, {
                rotateX: 0,
                rotateY: 0,
                translateZ: 30,
                duration: 0.6,
                ease: 'elastic.out(1, 0.5)',
            });
        };

        // Add event listeners
        containerRef.current.addEventListener('mousemove', handleMouseMove);
        containerRef.current.addEventListener('mouseleave', handleMouseLeave);

        // Cleanup
        return () => {
            console.log('ParentNFTReveal unmounted');
            tl.kill();
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
            containerRef.current?.removeEventListener('mousemove', handleMouseMove);
            containerRef.current?.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [showGif, onClose, parentImageUrl, parentName]);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-[4px] p-4 sm:p-6 pt-16 overflow-y-auto"
            style={{ paddingTop: 'calc(4rem + env(safe-area-inset-top))', perspective: '1000px' }}
        >
            {/* Background GIF */}
            <picture>
                <source srcSet={gifError ? placeholderImage : backgroundGif} type="image/gif" />
                <img
                    src={gifError ? placeholderImage : backgroundGif}
                    alt="Background animation"
                    className="absolute inset-0 z-0 w-full h-full object-cover"
                    style={{ opacity: 0.6 }}
                    onLoad={() => console.log('Background GIF loaded successfully')}
                    onError={() => {
                        console.error('Failed to load background GIF, using fallback');
                        setGifError(true);
                    }}
                />
            </picture>

            {/* Intro GIF */}
            {showGif && (
                <picture>
                    <source srcSet={gifError ? placeholderImage : backgroundGif} type="image/gif" />
                    <img
                        ref={gifRef}
                        src={gifError ? placeholderImage : backgroundGif}
                        alt="Intro animation"
                        className="absolute inset-0 z-10 w-full h-full object-cover"
                        onLoad={() => console.log('Intro GIF loaded successfully')}
                        onError={() => {
                            console.error('Failed to load intro GIF, using fallback');
                            setGifError(true);
                        }}
                    />
                </picture>
            )}

            {/* Background Glow */}
            <div
                ref={backgroundGlowRef}
                className="absolute inset-0 bg-gradient-radial from-[#4facfe]/20 to-transparent z-5"
            />

            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md inline-block z-20">
                {/* NFT Card */}
                <div
                    ref={cardRef}
                    className="relative bg-[#1a1e3b] rounded-xl p-1.5 sm:p-2.5 border border-[#4facfe]/30 shadow-2xl transform-gpu"
                    style={{ transformStyle: 'preserve-3d', transform: 'translateZ(50px)' }}
                >
                    {/* Close Button */}
                    <button
                        ref={closeButtonRef}
                        onClick={() => {
                            console.log('Close button clicked');
                            onClose();
                        }}
                        className="absolute top-2 sm:top-3 right-2 sm:right-3 text-gray-300 hover:text-white z-30 transition-all duration-200 hover:scale-125 hover:shadow-[0_0_15px_rgba(79,172,254,1)] bg-[#1a1e3b]/90 rounded-full p-2 cursor-pointer"
                        style={{ transform: 'translateZ(30px)', transformStyle: 'preserve-3d' }}
                    >
                        <X className="w-5 sm:w-6 h-5 sm:h-6" />
                    </button>

                    {/* Glowing Trail */}
                    <div
                        ref={trailRef}
                        className="absolute top-1/2 left-1/2 w-16 h-16 bg-gradient-to-r from-[#4facfe] to-[#9d71ea] rounded-full filter blur-xl transform -translate-x-1/2 -translate-y-1/2"
                        style={{ transform: 'translateZ(-10px)' }}
                    />

                    {/* Ripples */}
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div
                            key={`ripple-${i}`}
                            ref={(el) => {
                                if (el) rippleRefs.current[i] = el;
                            }}
                            className="absolute top-1/2 left-1/2 w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-r from-[#4facfe]/40 to-[#9d71ea]/40 rounded-full transform -translate-x-1/2 -translate-y-1/2"
                            style={{ opacity: 0.6 - i * 0.1, filter: 'blur(2px)', transform: 'translateZ(-20px)' }}
                        />
                    ))}

                    {/* Glowing Border */}
                    <div
                        ref={glowRef}
                        className="absolute inset-0 rounded-xl shadow-[0_0_20px_rgba(79,172,254,0.8)] sm:shadow-[0_0_25px_rgba(79,172,254,0.8)] mix-blend-screen"
                        style={{ transform: 'translateZ(10px)' }}
                    />

                    {/* Card Content */}
                    <div className="relative z-10 backface-hidden" style={{ transform: 'translateZ(30px)' }}>
                        <img
                            src={parentImageUrl || placeholderImage}
                            alt="Parent NFT"
                            className="w-full rounded-lg mb-1.5 sm:mb-2.5"
                            style={{ maxWidth: '100%', height: 'auto', transform: 'translateZ(40px)' }}
                            onError={(e) => {
                                console.error('Failed to load image:', parentImageUrl);
                                e.currentTarget.src = placeholderImage;
                            }}
                        />
                        <div ref={textRef} className="text-center" style={{ transform: 'translateZ(20px)' }}>
                            <h3 className="text-sm sm:text-lg md:text-xl font-bold text-[#4facfe] mb-1 sm:mb-1.5">
                                Parent Mint Revealed!
                            </h3>
                            <p className="text-xs sm:text-sm md:text-base text-white">
                                Parent: <span className="text-[#9d71ea]">{parentName}</span>
                            </p>
                        </div>
                    </div>

                    {/* Particles */}
                    {Array.from({ length: 60 }).map((_, i) => (
                        <div
                            key={`particle-${i}`}
                            ref={(el) => {
                                if (el) particlesRef.current[i] = el;
                            }}
                            className="absolute rounded-full"
                            style={{
                                width: `${Math.random() * 5 + 2}px`,
                                height: `${Math.random() * 5 + 2}px`,
                                background: i % 3 === 0 ? '#4facfe' : i % 3 === 1 ? '#9d71ea' : '#ffffff',
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                boxShadow: `0 0 6px ${i % 3 === 0
                                    ? 'rgba(79,172,254,0.9)'
                                    : i % 3 === 1
                                        ? 'rgba(157,113,234,0.9)'
                                        : 'rgba(255,255,255,0.9)'
                                    }`,
                                transform: `translateZ(${Math.random() * 50 - 25}px)`,
                                willChange: 'transform, opacity',
                            }}
                        />
                    ))}

                    {/* Flares */}
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div
                            key={`flare-${i}`}
                            ref={(el) => {
                                if (el) flareRefs.current[i] = el;
                            }}
                            className="absolute w-2 sm:w-3 h-20 sm:h-24 md:h-32 bg-gradient-to-b from-[#4facfe]/80 to-[#9d71ealden]/80"
                            style={{
                                top: '50%',
                                left: '50%',
                                transform: `translate(-50%, -50%) rotate(${i * 60}deg) translateZ(10px)`,
                                transformOrigin: 'center',
                                filter: 'blur(3px)',
                                willChange: 'transform, opacity',
                            }}
                        />
                    ))}

                    {/* Sparkles */}
                    {Array.from({ length: 12 }).map((_, i) => (
                        <div
                            key={`sparkle-${i}`}
                            ref={(el) => {
                                if (el) sparkleRefs.current[i] = el;
                            }}
                            className="absolute w-2 sm:w-3 h-2 sm:h-3 rounded-full bg-white"
                            style={{
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                boxShadow: '0 0 5px rgba(255,255,255,0.9)',
                                transform: `translateZ(${Math.random() * 30 - 15}px)`,
                                willChange: 'opacity, transform',
                            }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ParentNFTReveal;