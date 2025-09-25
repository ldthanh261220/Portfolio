import React, { useState, useEffect, useMemo } from 'react';

// Component background riêng - không bị re-render khi text thay đổi
const StarfieldBackground = React.memo(() => {
    const smallstarsData = useMemo(
        () =>
          [...Array(150)].map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            animationDuration: 8 + Math.random() * 12, // 8–20s
            animationDelay: Math.random() * 20, // delay ngẫu nhiên để không xuất hiện cùng lúc
          })),
        []
      );
      
      // Big stars (bay chậm hơn)
      const BigStarsData = useMemo(
        () =>
          [...Array(20)].map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            animationDuration: 15 + Math.random() * 25, // 15–40s
            animationDelay: Math.random() * 30,
          })),
        [])

    return (
        <>
            <div className="absolute inset-0">
                {/* Small Stars - bay từ dưới lên trên */}
                {smallstarsData.map((star) => (
                    <div
                        key={star.id}
                        className="absolute bg-white rounded-full will-change-transform animate-star-fly"
                        style={{
                            left: `${star.left}%`,
                            top: '100%', // bắt đầu từ dưới màn hình
                            width: `${Math.random() * 2 + 1}px`,
                            height: `${Math.random() * 2 + 1}px`,
                            animationDuration: `${star.animationDuration}s`,
                            animationDelay: `${star.animationDelay}s`,
                        }}
                    />
                ))}
                
                {/* Big Stars - bay từ dưới lên trên với hiệu ứng xoay */}
                {BigStarsData.map((star) => (
                    <div
                        key={`big-${star.id}`}
                        className="absolute bg-gradient-to-r from-cyan-400 to-white rounded-full will-change-transform animate-big-star-fly"
                        style={{
                            left: `${star.left}%`,
                            top: '100%', // bắt đầu từ dưới màn hình
                            width: `${Math.random() * 3 + 2}px`,
                            height: `${Math.random() * 3 + 2}px`,
                            animationDuration: `${star.animationDuration}s`,
                            animationDelay: `${star.animationDelay}s`,
                            boxShadow: '0 0 6px rgba(34, 211, 238, 0.6)'
                        }}
                    />
                ))}
                
                {/* Nebula effect */}
                <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-900 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
                <div className="absolute bottom-32 right-1/3 w-80 h-80 bg-blue-900 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 right-20 w-64 h-64 bg-cyan-900 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-2000"></div>
            </div>
        </>
    );
});

// Component gõ chữ riêng
const TypingText = () => {
    const [currentRole, setCurrentRole] = useState('');
    const [roleIndex, setRoleIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    
    const roles = ['Frontend Developer', 'Fullstack Developer', 'Software Engineer'];
    
    useEffect(() => {
        const currentText = roles[roleIndex];
        const typingSpeed = isDeleting ? 50 : 100;
        const pauseTime = 2000;
        
        const timer = setTimeout(() => {
            if (!isDeleting) {
                if (charIndex < currentText.length) {
                    setCurrentRole(currentText.slice(0, charIndex + 1));
                    setCharIndex(charIndex + 1);
                } else {
                    setTimeout(() => setIsDeleting(true), pauseTime);
                }
            } else {
                if (charIndex > 0) {
                    setCurrentRole(currentText.slice(0, charIndex - 1));
                    setCharIndex(charIndex - 1);
                } else {
                    setIsDeleting(false);
                    setRoleIndex((roleIndex + 1) % roles.length);
                }
            }
        }, typingSpeed);
        
        return () => clearTimeout(timer);
    }, [charIndex, isDeleting, roleIndex, roles]);

    return (
        <div className="text-2xl md:text-3xl text-gray-300 h-12 flex items-center">
            <span className="text-cyan-400 font-semibold">
                {currentRole}
                <span className="animate-pulse text-white">|</span>
            </span>
        </div>
    );
};

export default function Welcome() {
    return (
        <div className="container mx-auto  overflow-hidden bg-black">
            {/* Starfield Background - không bị re-render */}
            <StarfieldBackground />

            {/* Content */}
            <div className="relative z-10 min-h-screen flex items-center justify-between px-8 md:px-16 lg:px-24">
                {/* Left Side - Information */}
                <div className="flex-1 max-w-2xl py-20">
                    <div className="space-y-6">
                        {/* Greeting */}
                        <div className="animate-fade-in">
                            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
                                Hello, I'm
                            </h1>
                            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                                Le Dai Thanh
                            </h2>
                        </div>

                        {/* Animated Role */}
                        <div className="animate-fade-in delay-300">
                            <TypingText />
                        </div>

                        {/* Description */}
                        <div className="text-gray-300 text-lg md:text-xl leading-relaxed space-y-4 animate-fade-in delay-500">
                            <p>
                                I am a passionate Software Engineer with expertise in modern web technologies. 
                                I specialize in creating beautiful, functional, and user-friendly applications.
                            </p>
                            <p>
                                My experience includes working with{' '}
                                <span className="text-cyan-400 font-semibold">ReactJS</span>,{' '}
                                <span className="text-purple-400 font-semibold">React Native</span>,{' '}
                                <span className="text-pink-400 font-semibold">NextJS</span>, and{' '}
                                <span className="text-green-400 font-semibold">NodeJS</span>.
                            </p>
                        </div>

                        {/* Tech Stack */}
                        <div className="animate-fade-in delay-700">
                            <h3 className="text-xl font-semibold text-white mb-4">Tech Stack</h3>
                            <div className="flex flex-wrap gap-3">
                                {['ReactJS', 'React Native', 'NextJS', 'NodeJS', 'JavaScript', 'TypeScript'].map((tech, index) => (
                                    <span
                                        key={tech}
                                        className={`px-4 py-2 text-sm font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-lg backdrop-blur-sm transform transition-all duration-300 hover:scale-110 hover:bg-cyan-500/20 animate-bounce`}
                                        style={{
                                            animationDelay: `${index * 100}ms`,
                                            animationDuration: '1s',
                                            animationFillMode: 'both'
                                        }}
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Goal */}
                        <div className="animate-fade-in delay-1000">
                            <div className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
                                <span className="text-2xl">🎯</span>
                                My Goal
                            </div>
                            <div className="text-xl bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent font-semibold">
                                Becoming a Tech Lead
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex gap-4 pt-6 animate-fade-in delay-1200">
                            <button className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25">
                                View My Work
                            </button>
                            <button className="px-8 py-3 border border-cyan-400 text-cyan-400 font-semibold rounded-lg transform transition-all duration-300 hover:scale-105 hover:bg-cyan-400/10">
                                Contact Me
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Side - Profile Image */}
                <div className="hidden lg:flex flex-1 justify-center items-center">
                    <div className="relative">
                        {/* Animated rings around image */}
                        <div className="absolute inset-0 rounded-full border-2 border-cyan-400/30 animate-spin-slow"></div>
                        <div className="absolute inset-4 rounded-full border border-purple-400/20 animate-spin-slow-reverse"></div>
                        
                        {/* Profile image placeholder */}
                        <div className="relative w-80 h-80 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10 flex items-center justify-center animate-float">
                            {/* You can replace this with an actual image */}
                            <div className="text-6xl">👨‍💻</div>
                        </div>
                        
                        {/* Floating elements around image */}
                        <div className="absolute -top-4 -right-4 w-8 h-8 bg-cyan-400 rounded-full animate-bounce delay-500"></div>
                        <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-400 rounded-full animate-bounce delay-1000"></div>
                        <div className="absolute top-1/2 -left-8 w-4 h-4 bg-pink-400 rounded-full animate-bounce delay-1500"></div>
                    </div>
                </div>
            </div>

           

        </div>
    );
}