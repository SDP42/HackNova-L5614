import { useState, useMemo } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { Truck, Package, MapPin, Globe, Shield, Zap } from 'lucide-react';
import Globe3D from '../components/Globe3D';
import AnimatedBackground from '../components/AnimatedBackground';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    
    // Generate particles once using useMemo
    const particles = useMemo(() => {
        return Array.from({ length: 20 }, (_, i) => ({
            id: i,
            width: Math.random() * 4 + 2,
            height: Math.random() * 4 + 2,
            left: Math.random() * 100,
            top: Math.random() * 100,
            opacity: Math.random() * 0.5 + 0.2,
            duration: Math.random() * 10 + 10,
            delay: Math.random() * 5
        }));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); // Clear previous errors
        
        try {
            console.log('Attempting login...');
            const res = await axios.post('http://localhost:3000/api/auth/login', { email, password });
            
            if (!res.data || !res.data.token) {
                setError('Invalid response from server');
                return;
            }
            
            console.log('Login successful, setting localStorage...');
            // Set all items synchronously
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('role', res.data.role);
            localStorage.setItem('userId', res.data.userId.toString());
            localStorage.setItem('email', res.data.email);
            
            console.log('localStorage set, navigating to:', res.data.role);
            
            // Trigger custom event to notify ProtectedRoute
            window.dispatchEvent(new Event('localStorageUpdate'));
            
            // Navigate immediately - no delay needed
            const role = res.data.role;
            if (role === 'operator') {
                navigate('/operator', { replace: true });
            } else if (role === 'driver') {
                navigate('/driver', { replace: true });
            } else if (role === 'customer') {
                navigate('/customer', { replace: true });
            } else {
                setError('Unknown role received');
            }
        } catch (err) {
            console.error('Login error:', err);
            if (err.response) {
                // Server responded with a status code
                const errorMsg = err.response.data?.error || 'Invalid credentials';
                setError(errorMsg);
                console.error('Server error:', err.response.status, errorMsg);
            } else if (err.request) {
                // Request made but no response
                setError('Cannot connect to server. Ensure backend is running on http://localhost:3000');
                console.error('Network error:', err.request);
            } else {
                setError('Login failed. Please try again.');
                console.error('Error:', err.message);
            }
        }
    };

    return (
        <div className="flex items-center justify-center h-screen relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a2332 0%, #243447 100%)' }}>
            {/* CSS Animated Globe Background (fallback) */}
            <AnimatedBackground />
            
            {/* 3D Globe Background (Three.js - if supported) */}
            <Globe3D />
            
            {/* Animated Particles */}
            <div className="absolute inset-0 overflow-hidden" style={{ zIndex: 1 }}>
                {particles.map((particle) => (
                    <div
                        key={particle.id}
                        className="absolute rounded-full"
                        style={{
                            width: `${particle.width}px`,
                            height: `${particle.height}px`,
                            background: `rgba(59, 130, 246, ${particle.opacity})`,
                            left: `${particle.left}%`,
                            top: `${particle.top}%`,
                            animation: `float ${particle.duration}s infinite ease-in-out`,
                            animationDelay: `${particle.delay}s`,
                            boxShadow: '0 0 10px rgba(59, 130, 246, 0.5)'
                        }}
                    />
                ))}
            </div>
            
            <style>{`
                @keyframes float {
                    0%, 100% {
                        transform: translateY(0) translateX(0);
                        opacity: 0.3;
                    }
                    50% {
                        transform: translateY(-100px) translateX(50px);
                        opacity: 1;
                    }
                }
                @keyframes floatIcon {
                    0%, 100% {
                        transform: translateY(0) translateX(0) rotate(0deg);
                        opacity: 0.2;
                    }
                    25% {
                        transform: translateY(-30px) translateX(20px) rotate(5deg);
                        opacity: 0.4;
                    }
                    50% {
                        transform: translateY(-60px) translateX(-20px) rotate(-5deg);
                        opacity: 0.3;
                    }
                    75% {
                        transform: translateY(-30px) translateX(10px) rotate(3deg);
                        opacity: 0.4;
                    }
                }
                @keyframes pulseGlow {
                    0%, 100% {
                        opacity: 0.4;
                        transform: scale(1);
                    }
                    50% {
                        opacity: 0.8;
                        transform: scale(1.1);
                    }
                }
            `}</style>
            
            {/* Animated Icon Orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 1 }}>
                {/* Floating Animated Icons */}
                {[
                    { icon: Truck, size: 60, top: '15%', left: '10%', delay: 0, duration: 20 },
                    { icon: Package, size: 50, top: '25%', right: '15%', delay: 2, duration: 25 },
                    { icon: MapPin, size: 45, top: '70%', left: '12%', delay: 4, duration: 22 },
                    { icon: Globe, size: 55, top: '60%', right: '10%', delay: 1, duration: 28 },
                    { icon: Shield, size: 48, top: '40%', left: '8%', delay: 3, duration: 24 },
                    { icon: Zap, size: 52, top: '80%', right: '12%', delay: 5, duration: 26 }
                ].map((item, index) => {
                    const IconComponent = item.icon;
                    return (
                        <div
                            key={index}
                            className="absolute opacity-20"
                            style={{
                                top: item.top,
                                left: item.left,
                                animation: `floatIcon ${item.duration}s infinite ease-in-out`,
                                animationDelay: `${item.delay}s`
                            }}
                        >
                            <div className="p-4 rounded-full backdrop-blur-sm" style={{
                                background: 'rgba(59, 130, 246, 0.1)',
                                border: '2px solid rgba(59, 130, 246, 0.2)',
                                boxShadow: '0 0 30px rgba(59, 130, 246, 0.3)'
                            }}>
                                <IconComponent size={item.size} style={{ color: '#60a5fa' }} />
                            </div>
                        </div>
                    );
                })}
            </div>

            <form onSubmit={handleSubmit} className="p-10 rounded-2xl shadow-2xl w-full max-w-lg relative z-10 backdrop-blur-md" style={{
                background: 'rgba(45, 66, 87, 0.95)',
                border: '2px solid rgba(59, 130, 246, 0.3)',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 30px rgba(37, 99, 235, 0.3)'
            }}>
                <div className="text-center mb-8">
                    {/* Animated Logo/Icon */}
                    <div className="flex items-center justify-center mb-4">
                        <div className="relative">
                            <div className="absolute inset-0 rounded-full animate-pulse" style={{
                                background: 'radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)',
                                animation: 'pulseGlow 2s ease-in-out infinite'
                            }}></div>
                            <div className="relative p-4 rounded-full" style={{
                                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(37, 99, 235, 0.2) 100%)',
                                border: '2px solid rgba(59, 130, 246, 0.4)',
                                boxShadow: '0 0 40px rgba(59, 130, 246, 0.4)'
                            }}>
                                <Truck size={48} style={{ color: '#60a5fa' }} className="animate-bounce" />
                            </div>
                        </div>
                    </div>
                    <h2 className="text-4xl font-bold mb-2" style={{ color: '#ffffff' }}>Welcome Back</h2>
                    <p className="text-base" style={{ color: '#cbd5e1' }}>Sign in to continue</p>
                </div>
                {error && (
                    <div className="mb-4 p-3 rounded-lg" style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
                        <p className="text-sm" style={{ color: '#ef4444' }}>{error}</p>
                    </div>
                )}
                <div className="mb-5">
                <input
                        className="w-full p-4 rounded-xl transition-all text-lg"
                        style={{
                            background: '#243447',
                            border: '2px solid rgba(59, 130, 246, 0.2)',
                            color: '#ffffff',
                            fontSize: '16px'
                        }}
                    type="email"
                        placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                        onFocus={(e) => {
                            e.target.style.borderColor = '#2563eb';
                            e.target.style.boxShadow = '0 0 0 4px rgba(37, 99, 235, 0.1), 0 0 20px rgba(37, 99, 235, 0.3)';
                            e.target.style.transform = 'scale(1.02)';
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = 'rgba(59, 130, 246, 0.2)';
                            e.target.style.boxShadow = 'none';
                            e.target.style.transform = 'scale(1)';
                        }}
                    required
                />
                </div>
                <div className="mb-8">
                <input
                        className="w-full p-4 rounded-xl transition-all text-lg"
                        style={{
                            background: '#243447',
                            border: '2px solid rgba(59, 130, 246, 0.2)',
                            color: '#ffffff',
                            fontSize: '16px'
                        }}
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                        onFocus={(e) => {
                            e.target.style.borderColor = '#2563eb';
                            e.target.style.boxShadow = '0 0 0 4px rgba(37, 99, 235, 0.1), 0 0 20px rgba(37, 99, 235, 0.3)';
                            e.target.style.transform = 'scale(1.02)';
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = 'rgba(59, 130, 246, 0.2)';
                            e.target.style.boxShadow = 'none';
                            e.target.style.transform = 'scale(1)';
                        }}
                    required
                />
                </div>
                <button 
                    type="submit" 
                    className="w-full p-4 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-3 text-lg"
                    style={{
                        background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
                        boxShadow: '0 8px 16px -4px rgba(0, 0, 0, 0.4), 0 0 25px rgba(37, 99, 235, 0.4)',
                        border: '2px solid rgba(59, 130, 246, 0.3)'
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-3px) scale(1.02)';
                        e.target.style.boxShadow = '0 12px 24px -4px rgba(0, 0, 0, 0.5), 0 0 35px rgba(37, 99, 235, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0) scale(1)';
                        e.target.style.boxShadow = '0 8px 16px -4px rgba(0, 0, 0, 0.4), 0 0 25px rgba(37, 99, 235, 0.4)';
                    }}
                >
                    <Zap size={24} className="animate-pulse" />
                    Login
                </button>
                <p className="mt-4 text-sm text-center">
                    <span style={{ color: '#cbd5e1' }}>Don't have an account? </span>
                    <Link to="/register" className="font-semibold hover:underline" style={{ color: '#60a5fa' }}>Register</Link>
                </p>
            </form>
        </div>
    );
};

export default Login;
