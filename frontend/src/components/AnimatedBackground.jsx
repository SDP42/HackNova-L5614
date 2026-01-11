import { useEffect, useState } from 'react';

function AnimatedBackground() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <>
            {/* CSS-based animated globe background */}
            <div className="animated-globe-container">
                <div className="globe-outer"></div>
                <div className="globe-middle"></div>
                <div className="globe-inner"></div>
            </div>
            <style>{`
                .animated-globe-container {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 600px;
                    height: 600px;
                    z-index: 0;
                    pointer-events: none;
                    opacity: 0.4;
                }

                .globe-outer {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 500px;
                    height: 500px;
                    border-radius: 50%;
                    border: 3px solid rgba(59, 130, 246, 0.3);
                    background: radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.2) 0%, transparent 70%);
                    animation: rotateGlobe 30s linear infinite;
                    box-shadow: 
                        0 0 60px rgba(59, 130, 246, 0.3),
                        inset 0 0 60px rgba(37, 99, 235, 0.2);
                }

                .globe-middle {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 400px;
                    height: 400px;
                    border-radius: 50%;
                    border: 2px solid rgba(96, 165, 250, 0.2);
                    background: radial-gradient(circle at 30% 30%, rgba(96, 165, 250, 0.15) 0%, transparent 70%);
                    animation: rotateGlobeReverse 25s linear infinite;
                    box-shadow: inset 0 0 40px rgba(59, 130, 246, 0.2);
                }

                .globe-inner {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 300px;
                    height: 300px;
                    border-radius: 50%;
                    background: radial-gradient(circle at 30% 30%, rgba(37, 99, 235, 0.3) 0%, rgba(37, 99, 235, 0.1) 50%, transparent 100%);
                    animation: rotateGlobe 20s linear infinite;
                    box-shadow: 
                        0 0 40px rgba(37, 99, 235, 0.4),
                        inset 0 0 30px rgba(59, 130, 246, 0.3);
                }

                @keyframes rotateGlobe {
                    from {
                        transform: translate(-50%, -50%) rotate(0deg);
                    }
                    to {
                        transform: translate(-50%, -50%) rotate(360deg);
                    }
                }

                @keyframes rotateGlobeReverse {
                    from {
                        transform: translate(-50%, -50%) rotate(360deg);
                    }
                    to {
                        transform: translate(-50%, -50%) rotate(0deg);
                    }
                }

                @media (max-width: 768px) {
                    .animated-globe-container {
                        width: 400px;
                        height: 400px;
                    }
                    .globe-outer {
                        width: 350px;
                        height: 350px;
                    }
                    .globe-middle {
                        width: 280px;
                        height: 280px;
                    }
                    .globe-inner {
                        width: 210px;
                        height: 210px;
                    }
                }
            `}</style>
        </>
    );
}

export default AnimatedBackground;
