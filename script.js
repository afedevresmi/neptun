// ===== NEPTUN PASHA - Animation Engine Platform =====
(function() {
    'use strict';

    // ===== CONFIG MANAGER =====
    const ConfigManager = {
        animations: [],
        categories: ['entrance', 'exit', 'attention', 'rotate', 'cyber', 'neon', '3d', 'morph', 'particle', 'wave', 'blur', 'color', 'skew', 'scale', 'text', 'futuristic'],
        
        baseAnimations: [
            // Modern Entrance (10) - TREND
            { name: 'fadeIn', cat: 'entrance', trend: true },
            { name: 'slideInUp', cat: 'entrance', trend: true },
            { name: 'slideInDown', cat: 'entrance', trend: false },
            { name: 'slideInLeft', cat: 'entrance', trend: false },
            { name: 'slideInRight', cat: 'entrance', trend: false },
            { name: 'zoomIn', cat: 'entrance', trend: true },
            { name: 'bounceIn', cat: 'entrance', trend: true },
            { name: 'flipInX', cat: 'entrance', trend: false },
            { name: 'flipInY', cat: 'entrance', trend: false },
            { name: 'rotateIn', cat: 'entrance', trend: false },
            
            // Exit (7)
            { name: 'fadeOut', cat: 'exit', trend: false },
            { name: 'slideOutUp', cat: 'exit', trend: false },
            { name: 'slideOutDown', cat: 'exit', trend: false },
            { name: 'slideOutLeft', cat: 'exit', trend: false },
            { name: 'slideOutRight', cat: 'exit', trend: false },
            { name: 'zoomOut', cat: 'exit', trend: false },
            { name: 'bounceOut', cat: 'exit', trend: false },
            
            // Attention (10) - TREND
            { name: 'bounce', cat: 'attention', trend: false },
            { name: 'flash', cat: 'attention', trend: false },
            { name: 'pulse', cat: 'attention', trend: true },
            { name: 'rubberBand', cat: 'attention', trend: true },
            { name: 'shake', cat: 'attention', trend: true },
            { name: 'swing', cat: 'attention', trend: false },
            { name: 'tada', cat: 'attention', trend: true },
            { name: 'wobble', cat: 'attention', trend: false },
            { name: 'jello', cat: 'attention', trend: false },
            { name: 'heartBeat', cat: 'attention', trend: true },
            
            // Rotate (5)
            { name: 'rotateClockwise', cat: 'rotate', trend: false },
            { name: 'rotateCounterClockwise', cat: 'rotate', trend: false },
            { name: 'spin', cat: 'rotate', trend: true },
            { name: 'spiral', cat: 'rotate', trend: true },
            { name: 'twist', cat: 'rotate', trend: false },
            
            // Cyber (8) - TREND
            { name: 'glitch', cat: 'cyber', trend: true },
            { name: 'glitchIntense', cat: 'cyber', trend: true },
            { name: 'dataStream', cat: 'cyber', trend: true },
            { name: 'pixelate', cat: 'cyber', trend: false },
            { name: 'chromatic', cat: 'cyber', trend: true },
            { name: 'vhs', cat: 'cyber', trend: true },
            { name: 'cyberpunk', cat: 'cyber', trend: true },
            { name: 'scanline', cat: 'cyber', trend: false },
            
            // Neon (5) - TREND
            { name: 'neonGlow', cat: 'neon', trend: true },
            { name: 'neonPulse', cat: 'neon', trend: true },
            { name: 'neonFlicker', cat: 'neon', trend: true },
            { name: 'electricGlow', cat: 'neon', trend: true },
            { name: 'plasmaGlow', cat: 'neon', trend: true },
            
            // 3D (6) - TREND
            { name: 'flip3D', cat: '3d', trend: true },
            { name: 'cube3D', cat: '3d', trend: true },
            { name: 'perspective3D', cat: '3d', trend: false },
            { name: 'cardFlip', cat: '3d', trend: true },
            { name: 'doorSwing', cat: '3d', trend: false },
            { name: 'bookOpen', cat: '3d', trend: false },
            
            // Morph (4) - TREND
            { name: 'morph', cat: 'morph', trend: true },
            { name: 'liquidMorph', cat: 'morph', trend: true },
            { name: 'blobMorph', cat: 'morph', trend: true },
            { name: 'shapeMorph', cat: 'morph', trend: false },
            
            // Particle (5) - TREND
            { name: 'explode', cat: 'particle', trend: true },
            { name: 'implode', cat: 'particle', trend: false },
            { name: 'shatter', cat: 'particle', trend: true },
            { name: 'disintegrate', cat: 'particle', trend: true },
            { name: 'assemble', cat: 'particle', trend: false },
            
            // Wave (5)
            { name: 'wave', cat: 'wave', trend: false },
            { name: 'ripple', cat: 'wave', trend: true },
            { name: 'waterWave', cat: 'wave', trend: false },
            { name: 'elastic', cat: 'wave', trend: true },
            { name: 'jelly', cat: 'wave', trend: true },
            
            // Blur (4)
            { name: 'blurIn', cat: 'blur', trend: true },
            { name: 'blurOut', cat: 'blur', trend: false },
            { name: 'focusIn', cat: 'blur', trend: true },
            { name: 'depthOfField', cat: 'blur', trend: false },
            
            // Color (5) - TREND
            { name: 'rainbow', cat: 'color', trend: true },
            { name: 'hueRotate', cat: 'color', trend: true },
            { name: 'colorShift', cat: 'color', trend: true },
            { name: 'gradientShift', cat: 'color', trend: false },
            { name: 'prism', cat: 'color', trend: true },
            
            // Skew (4)
            { name: 'skewIn', cat: 'skew', trend: false },
            { name: 'skewOut', cat: 'skew', trend: false },
            { name: 'warp', cat: 'skew', trend: true },
            { name: 'distort', cat: 'skew', trend: false },
            
            // Scale (6)
            { name: 'scaleUp', cat: 'scale', trend: false },
            { name: 'scaleDown', cat: 'scale', trend: false },
            { name: 'expand', cat: 'scale', trend: true },
            { name: 'compress', cat: 'scale', trend: false },
            { name: 'stretch', cat: 'scale', trend: false },
            { name: 'squash', cat: 'scale', trend: false },
            
            // Text (4) - TREND
            { name: 'typewriter', cat: 'text', trend: true },
            { name: 'textReveal', cat: 'text', trend: true },
            { name: 'letterSpacing', cat: 'text', trend: false },
            { name: 'textShadow', cat: 'text', trend: false },
            
            // Futuristic (5) - TREND
            { name: 'hologram', cat: 'futuristic', trend: true },
            { name: 'hologramFlicker', cat: 'futuristic', trend: true },
            { name: 'scanEffect', cat: 'futuristic', trend: false },
            { name: 'matrixRain', cat: 'futuristic', trend: true },
            { name: 'digitalNoise', cat: 'futuristic', trend: false }
        ],

        generateAnimations() {
            this.baseAnimations.forEach((base, index) => {
                this.animations.push({
                    id: `anim-${String(index + 1).padStart(3, '0')}`,
                    name: base.name,
                    base: base.name,
                    category: base.cat,
                    trend: base.trend || false,
                    duration: 1.2,
                    intensity: 1,
                    description: `${base.name} - Modern ${base.cat} animation`
                });
            });
        }
    };

    // ===== ANIMATION ENGINE =====
    const AnimationEngine = {
        styleElement: null,

        init() {
            this.styleElement = document.createElement('style');
            document.head.appendChild(this.styleElement);
            this.generateCSS();
        },

        generateCSS() {
            const keyframes = `
@keyframes fadeIn { 0% { opacity: 0; } 100% { opacity: 1; } }
@keyframes slideInUp { 0% { transform: translateY(100px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
@keyframes slideInDown { 0% { transform: translateY(-100px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
@keyframes slideInLeft { 0% { transform: translateX(-100px); opacity: 0; } 100% { transform: translateX(0); opacity: 1; } }
@keyframes slideInRight { 0% { transform: translateX(100px); opacity: 0; } 100% { transform: translateX(0); opacity: 1; } }
@keyframes zoomIn { 0% { transform: scale(0); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
@keyframes bounceIn { 0% { transform: scale(0); opacity: 0; } 50% { transform: scale(1.2); } 100% { transform: scale(1); opacity: 1; } }
@keyframes flipInX { 0% { transform: perspective(400px) rotateX(90deg); opacity: 0; } 100% { transform: perspective(400px) rotateX(0); opacity: 1; } }
@keyframes flipInY { 0% { transform: perspective(400px) rotateY(90deg); opacity: 0; } 100% { transform: perspective(400px) rotateY(0); opacity: 1; } }
@keyframes rotateIn { 0% { transform: rotate(-360deg); opacity: 0; } 100% { transform: rotate(0); opacity: 1; } }
@keyframes fadeOut { 0% { opacity: 1; } 100% { opacity: 0; } }
@keyframes slideOutUp { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-100px); opacity: 0; } }
@keyframes slideOutDown { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(100px); opacity: 0; } }
@keyframes slideOutLeft { 0% { transform: translateX(0); opacity: 1; } 100% { transform: translateX(-100px); opacity: 0; } }
@keyframes slideOutRight { 0% { transform: translateX(0); opacity: 1; } 100% { transform: translateX(100px); opacity: 0; } }
@keyframes zoomOut { 0% { transform: scale(1); opacity: 1; } 100% { transform: scale(0); opacity: 0; } }
@keyframes bounceOut { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.2); } 100% { transform: scale(0); opacity: 0; } }
@keyframes bounce { 0%, 20%, 50%, 80%, 100% { transform: translateY(0); } 40% { transform: translateY(-30px); } 60% { transform: translateY(-15px); } }
@keyframes flash { 0%, 50%, 100% { opacity: 1; } 25%, 75% { opacity: 0; } }
@keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
@keyframes rubberBand { 0%, 100% { transform: scale(1); } 30% { transform: scaleX(1.25) scaleY(0.75); } 40% { transform: scaleX(0.75) scaleY(1.25); } 50% { transform: scaleX(1.15) scaleY(0.85); } 65% { transform: scaleX(0.95) scaleY(1.05); } 75% { transform: scaleX(1.05) scaleY(0.95); } }
@keyframes shake { 0%, 100% { transform: translateX(0); } 10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); } 20%, 40%, 60%, 80% { transform: translateX(10px); } }
@keyframes swing { 20% { transform: rotate(15deg); } 40% { transform: rotate(-10deg); } 60% { transform: rotate(5deg); } 80% { transform: rotate(-5deg); } 100% { transform: rotate(0deg); } }
@keyframes tada { 0%, 100% { transform: scale(1) rotate(0); } 10%, 20% { transform: scale(0.9) rotate(-3deg); } 30%, 50%, 70%, 90% { transform: scale(1.1) rotate(3deg); } 40%, 60%, 80% { transform: scale(1.1) rotate(-3deg); } }
@keyframes wobble { 0%, 100% { transform: translateX(0); } 15% { transform: translateX(-25px) rotate(-5deg); } 30% { transform: translateX(20px) rotate(3deg); } 45% { transform: translateX(-15px) rotate(-3deg); } 60% { transform: translateX(10px) rotate(2deg); } 75% { transform: translateX(-5px) rotate(-1deg); } }
@keyframes jello { 0%, 100% { transform: skewX(0deg) skewY(0deg); } 30% { transform: skewX(-12.5deg) skewY(-12.5deg); } 40% { transform: skewX(6.25deg) skewY(6.25deg); } 50% { transform: skewX(-3.125deg) skewY(-3.125deg); } 65% { transform: skewX(1.5625deg) skewY(1.5625deg); } 75% { transform: skewX(-0.78125deg) skewY(-0.78125deg); } }
@keyframes heartBeat { 0%, 100% { transform: scale(1); } 14% { transform: scale(1.3); } 28% { transform: scale(1); } 42% { transform: scale(1.3); } 70% { transform: scale(1); } }
@keyframes rotateClockwise { 0% { transform: rotate(0); } 100% { transform: rotate(360deg); } }
@keyframes rotateCounterClockwise { 0% { transform: rotate(0); } 100% { transform: rotate(-360deg); } }
@keyframes spin { 0% { transform: rotate(0); } 100% { transform: rotate(720deg); } }
@keyframes spiral { 0% { transform: rotate(0) scale(0); opacity: 0; } 100% { transform: rotate(720deg) scale(1); opacity: 1; } }
@keyframes twist { 0%, 100% { transform: rotate(0) scale(1); } 50% { transform: rotate(180deg) scale(1.2); } }
@keyframes glitch { 0%, 100% { transform: translate(0); } 20% { transform: translate(-5px, 5px); } 40% { transform: translate(-5px, -5px); } 60% { transform: translate(5px, 5px); } 80% { transform: translate(5px, -5px); } }
@keyframes glitchIntense { 0%, 100% { transform: translate(0) skew(0); clip-path: inset(0); } 10% { transform: translate(-10px, 5px) skew(2deg); clip-path: inset(10% 0 30% 0); } 20% { transform: translate(10px, -5px) skew(-2deg); clip-path: inset(60% 0 10% 0); } 30% { transform: translate(-5px, 10px) skew(1deg); clip-path: inset(20% 0 50% 0); } 40% { transform: translate(5px, -10px) skew(-1deg); clip-path: inset(40% 0 20% 0); } }
@keyframes dataStream { 0% { transform: translateY(-100%); opacity: 0; } 50% { opacity: 1; } 100% { transform: translateY(100%); opacity: 0; } }
@keyframes pixelate { 0% { filter: blur(10px); transform: scale(0.5); } 100% { filter: blur(0); transform: scale(1); } }
@keyframes chromatic { 0%, 100% { text-shadow: 0 0 0 red, 0 0 0 blue; } 50% { text-shadow: -3px 0 0 red, 3px 0 0 blue; } }
@keyframes vhs { 0%, 100% { transform: translateX(0); filter: hue-rotate(0deg); } 50% { transform: translateX(2px); filter: hue-rotate(90deg); } }
@keyframes cyberpunk { 0% { transform: skewX(-20deg) translateX(-100%); opacity: 0; } 100% { transform: skewX(0) translateX(0); opacity: 1; } }
@keyframes scanline { 0% { background-position: 0 0; } 100% { background-position: 0 100%; } }
@keyframes neonGlow { 0%, 100% { filter: brightness(1) drop-shadow(0 0 5px currentColor); } 50% { filter: brightness(2) drop-shadow(0 0 20px currentColor); } }
@keyframes neonPulse { 0%, 100% { text-shadow: 0 0 5px currentColor, 0 0 10px currentColor; } 50% { text-shadow: 0 0 20px currentColor, 0 0 30px currentColor, 0 0 40px currentColor; } }
@keyframes neonFlicker { 0%, 100% { opacity: 1; } 41%, 43%, 45%, 47% { opacity: 0.3; } 42%, 44%, 46% { opacity: 1; } }
@keyframes electricGlow { 0%, 100% { filter: brightness(1); text-shadow: 0 0 10px cyan; } 50% { filter: brightness(1.5); text-shadow: 0 0 20px cyan, 0 0 30px cyan, 0 0 40px cyan; } }
@keyframes plasmaGlow { 0% { filter: hue-rotate(0deg) brightness(1.2); } 100% { filter: hue-rotate(360deg) brightness(1.2); } }
@keyframes flip3D { 0% { transform: perspective(400px) rotateY(0); } 100% { transform: perspective(400px) rotateY(360deg); } }
@keyframes cube3D { 0% { transform: perspective(400px) rotateX(0) rotateY(0); } 100% { transform: perspective(400px) rotateX(360deg) rotateY(360deg); } }
@keyframes perspective3D { 0% { transform: perspective(1000px) rotateY(0); } 100% { transform: perspective(1000px) rotateY(180deg); } }
@keyframes cardFlip { 0% { transform: perspective(400px) rotateY(0); } 50% { transform: perspective(400px) rotateY(90deg); } 100% { transform: perspective(400px) rotateY(180deg); } }
@keyframes doorSwing { 0% { transform: perspective(400px) rotateY(0); transform-origin: left; } 100% { transform: perspective(400px) rotateY(-90deg); transform-origin: left; } }
@keyframes bookOpen { 0% { transform: perspective(400px) rotateY(-90deg); opacity: 0; } 100% { transform: perspective(400px) rotateY(0); opacity: 1; } }
@keyframes morph { 0%, 100% { border-radius: 50%; } 25% { border-radius: 0%; } 50% { border-radius: 50% 0 50% 0; } 75% { border-radius: 0 50% 0 50%; } }
@keyframes liquidMorph { 0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; } 50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; } }
@keyframes blobMorph { 0%, 100% { border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%; transform: rotate(0deg); } 50% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; transform: rotate(180deg); } }
@keyframes shapeMorph { 0% { clip-path: circle(50%); } 33% { clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%); } 66% { clip-path: polygon(50% 0%, 100% 100%, 0% 100%); } 100% { clip-path: circle(50%); } }
@keyframes explode { 0% { transform: scale(1); opacity: 1; } 100% { transform: scale(3); opacity: 0; } }
@keyframes implode { 0% { transform: scale(3); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
@keyframes shatter { 0% { transform: scale(1) rotate(0); opacity: 1; } 100% { transform: scale(0.5) rotate(45deg); opacity: 0; } }
@keyframes disintegrate { 0% { transform: scale(1); opacity: 1; filter: blur(0); } 100% { transform: scale(0.8); opacity: 0; filter: blur(20px); } }
@keyframes assemble { 0% { transform: scale(0); opacity: 0; } 50% { transform: scale(1.5); opacity: 0.5; } 100% { transform: scale(1); opacity: 1; } }
@keyframes wave { 0%, 100% { transform: translateY(0); } 25% { transform: translateY(-20px); } 75% { transform: translateY(20px); } }
@keyframes ripple { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.1); opacity: 0.7; } 100% { transform: scale(1); opacity: 1; } }
@keyframes waterWave { 0%, 100% { transform: translateY(0) scaleY(1); } 50% { transform: translateY(-10px) scaleY(0.95); } }
@keyframes elastic { 0% { transform: scale(0); } 55% { transform: scale(1.2); } 70% { transform: scale(0.9); } 85% { transform: scale(1.05); } 100% { transform: scale(1); } }
@keyframes jelly { 0%, 100% { transform: scale(1, 1); } 25% { transform: scale(0.9, 1.1); } 50% { transform: scale(1.1, 0.9); } 75% { transform: scale(0.95, 1.05); } }
@keyframes blurIn { 0% { filter: blur(20px); opacity: 0; } 100% { filter: blur(0); opacity: 1; } }
@keyframes blurOut { 0% { filter: blur(0); opacity: 1; } 100% { filter: blur(20px); opacity: 0; } }
@keyframes focusIn { 0% { filter: blur(12px); transform: scale(1.2); opacity: 0; } 100% { filter: blur(0); transform: scale(1); opacity: 1; } }
@keyframes depthOfField { 0%, 100% { filter: blur(0); } 50% { filter: blur(5px); } }
@keyframes rainbow { 0% { filter: hue-rotate(0deg); } 100% { filter: hue-rotate(360deg); } }
@keyframes hueRotate { 0% { filter: hue-rotate(0deg); } 100% { filter: hue-rotate(360deg); } }
@keyframes colorShift { 0% { filter: hue-rotate(0deg) saturate(1); } 50% { filter: hue-rotate(180deg) saturate(1.5); } 100% { filter: hue-rotate(360deg) saturate(1); } }
@keyframes gradientShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
@keyframes prism { 0%, 100% { filter: hue-rotate(0deg) brightness(1); } 33% { filter: hue-rotate(120deg) brightness(1.2); } 66% { filter: hue-rotate(240deg) brightness(1.2); } }
@keyframes skewIn { 0% { transform: skewX(30deg); opacity: 0; } 100% { transform: skewX(0); opacity: 1; } }
@keyframes skewOut { 0% { transform: skewX(0); opacity: 1; } 100% { transform: skewX(30deg); opacity: 0; } }
@keyframes warp { 0%, 100% { transform: perspective(500px) rotateY(0); } 50% { transform: perspective(500px) rotateY(180deg); } }
@keyframes distort { 0%, 100% { transform: skew(0, 0); } 25% { transform: skew(10deg, 10deg); } 75% { transform: skew(-10deg, -10deg); } }
@keyframes scaleUp { 0% { transform: scale(0.5); } 100% { transform: scale(1); } }
@keyframes scaleDown { 0% { transform: scale(1.5); } 100% { transform: scale(1); } }
@keyframes expand { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.3); } }
@keyframes compress { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(0.7); } }
@keyframes stretch { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(1.5); } }
@keyframes squash { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(0.6); } }
@keyframes typewriter { 0% { width: 0; } 100% { width: 100%; } }
@keyframes textReveal { 0% { clip-path: inset(0 100% 0 0); } 100% { clip-path: inset(0 0 0 0); } }
@keyframes letterSpacing { 0%, 100% { letter-spacing: 0; } 50% { letter-spacing: 10px; } }
@keyframes textShadow { 0%, 100% { text-shadow: 0 0 0 transparent; } 50% { text-shadow: 5px 5px 10px rgba(0,0,0,0.5); } }
@keyframes hologram { 0%, 100% { opacity: 1; transform: translateZ(0); } 50% { opacity: 0.5; transform: translateZ(50px); } }
@keyframes hologramFlicker { 0%, 100% { opacity: 1; } 10%, 30%, 50%, 70%, 90% { opacity: 0.3; } 20%, 40%, 60%, 80% { opacity: 1; } }
@keyframes scanEffect { 0% { transform: translateY(-100%); } 100% { transform: translateY(100%); } }
@keyframes matrixRain { 0% { transform: translateY(-100%); opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { transform: translateY(100%); opacity: 0; } }
@keyframes digitalNoise { 0%, 100% { filter: contrast(1) brightness(1); } 50% { filter: contrast(1.5) brightness(1.2); } }
            `;
            this.styleElement.textContent = keyframes;
        },

        applyAnimation(element, animation) {
            element.style.animation = `${animation.base} calc(${animation.duration}s / var(--animation-speed, 1)) ease-in-out infinite`;
        }
    };

    // ===== THEME ENGINE =====
    const ThemeEngine = {
        themes: {
            'cosmic-dark': { name: 'Cosmic Dark', vars: { '--bg-color': '#0a0a12', '--card-bg': '#12121f', '--accent': '#00ffff', '--accent-secondary': '#ff00ff', '--text-color': '#ffffff', '--text-secondary': '#a0a0b0', '--border-color': 'rgba(0, 255, 255, 0.2)' }},
            'neon-cyber': { name: 'Neon Cyber', vars: { '--bg-color': '#000000', '--card-bg': '#0d0d0d', '--accent': '#ff00ff', '--accent-secondary': '#00ff00', '--text-color': '#ffffff', '--text-secondary': '#888888', '--border-color': 'rgba(255, 0, 255, 0.3)' }},
            'minimal-light': { name: 'Minimal Light', vars: { '--bg-color': '#f5f5f5', '--card-bg': '#ffffff', '--accent': '#0066ff', '--accent-secondary': '#ff6600', '--text-color': '#333333', '--text-secondary': '#666666', '--border-color': 'rgba(0, 102, 255, 0.2)' }},
            'glass-ui': { name: 'Glass UI', vars: { '--bg-color': '#1a1a2e', '--card-bg': 'rgba(255, 255, 255, 0.1)', '--accent': '#00d4ff', '--accent-secondary': '#ff0080', '--text-color': '#ffffff', '--text-secondary': '#cccccc', '--border-color': 'rgba(255, 255, 255, 0.2)' }},
            'holographic': { name: 'Holographic', vars: { '--bg-color': '#0f0f23', '--card-bg': '#1a1a35', '--accent': '#00ffaa', '--accent-secondary': '#ff00aa', '--text-color': '#e0e0ff', '--text-secondary': '#8080aa', '--border-color': 'rgba(0, 255, 170, 0.3)' }},
            'brutalist': { name: 'Brutalist', vars: { '--bg-color': '#ffffff', '--card-bg': '#000000', '--accent': '#ff0000', '--accent-secondary': '#0000ff', '--text-color': '#000000', '--text-secondary': '#666666', '--border-color': '#000000' }},
            'soft-pastel': { name: 'Soft Pastel', vars: { '--bg-color': '#fef6fb', '--card-bg': '#ffffff', '--accent': '#ff6b9d', '--accent-secondary': '#c44569', '--text-color': '#2c2c54', '--text-secondary': '#706c8a', '--border-color': 'rgba(255, 107, 157, 0.2)' }},
            'matrix': { name: 'Matrix', vars: { '--bg-color': '#000000', '--card-bg': '#001100', '--accent': '#00ff00', '--accent-secondary': '#00aa00', '--text-color': '#00ff00', '--text-secondary': '#008800', '--border-color': 'rgba(0, 255, 0, 0.3)' }}
        },
        currentTheme: 'cosmic-dark',
        init() {
            const saved = localStorage.getItem('theme');
            if (saved && this.themes[saved]) this.applyTheme(saved);
        },
        applyTheme(themeId) {
            const theme = this.themes[themeId];
            if (!theme) return;
            Object.entries(theme.vars).forEach(([key, value]) => {
                document.documentElement.style.setProperty(key, value);
            });
            this.currentTheme = themeId;
            localStorage.setItem('theme', themeId);
        },
        applyCustomTheme(vars) {
            Object.entries(vars).forEach(([key, value]) => {
                document.documentElement.style.setProperty(key, value);
            });
        },
        exportTheme() {
            return JSON.stringify(this.themes[this.currentTheme], null, 2);
        }
    };

    // ===== I18N MANAGER =====
    const I18nManager = {
        currentLang: 'en',
        translations: {
            en: {
                heroTitle: 'Animation Engine Platform',
                heroSubtitle: '100+ Unique Professional Animations • Modular • Extensible',
                labelSpeed: 'Speed', labelGlow: 'Glow', labelTextSize: 'Text Size',
                labelRandom: 'Random', labelReset: 'Reset', labelExport: 'Export',
                labelCustomTheme: 'Custom Theme', modalThemeTitle: 'Theme Builder',
                modalExportTitle: 'Export Options', copy: 'Copy', showCode: 'Code',
                download: 'Download', searchPlaceholder: 'Search animations...'
            },
            tr: {
                heroTitle: 'Animasyon Motoru Platformu',
                heroSubtitle: '100+ Benzersiz Profesyonel Animasyon • Modüler • Genişletilebilir',
                labelSpeed: 'Hız', labelGlow: 'Parlama', labelTextSize: 'Metin Boyutu',
                labelRandom: 'Rastgele', labelReset: 'Sıfırla', labelExport: 'Dışa Aktar',
                labelCustomTheme: 'Özel Tema', modalThemeTitle: 'Tema Oluşturucu',
                modalExportTitle: 'Dışa Aktarma Seçenekleri', copy: 'Kopyala', showCode: 'Kod',
                download: 'İndir', searchPlaceholder: 'Animasyon ara...'
            }
        },
        init() {
            const saved = localStorage.getItem('language');
            if (saved && this.translations[saved]) this.setLanguage(saved);
        },
        setLanguage(lang) {
            this.currentLang = lang;
            localStorage.setItem('language', lang);
            this.updateUI();
        },
        updateUI() {
            const t = this.translations[this.currentLang];
            document.getElementById('heroTitle').textContent = t.heroTitle;
            document.getElementById('heroSubtitle').textContent = t.heroSubtitle;
            document.getElementById('labelSpeed').textContent = t.labelSpeed;
            document.getElementById('labelGlow').textContent = t.labelGlow;
            document.getElementById('labelTextSize').textContent = t.labelTextSize;
            document.getElementById('labelRandom').textContent = t.labelRandom;
            document.getElementById('labelReset').textContent = t.labelReset;
            document.getElementById('labelExport').textContent = t.labelExport;
            document.getElementById('labelCustomTheme').textContent = t.labelCustomTheme;
            document.getElementById('modalThemeTitle').textContent = t.modalThemeTitle;
            document.getElementById('modalExportTitle').textContent = t.modalExportTitle;
            document.getElementById('searchInput').placeholder = t.searchPlaceholder;
        },
        t(key) {
            return this.translations[this.currentLang][key] || key;
        }
    };

    // ===== PLUGIN & EXPORT MANAGERS =====
    const PluginManager = {
        plugins: [],
        register(plugin) {
            this.plugins.push(plugin);
            if (plugin.register) plugin.register(AnimationEngine);
        },
        exportTemplate() {
            return `const MyPlugin = {\n    name: "MyCustomPlugin",\n    version: "1.0.0",\n    register(engine) {\n        // Add custom animations\n    }\n};\nPluginManager.register(MyPlugin);`;
        }
    };

    const ExportManager = {
        exportAllCSS() {
            this.downloadFile('animations.css', AnimationEngine.styleElement.textContent);
        },
        exportAnimation(animation) {
            const css = `.${animation.id} {\n    animation: ${animation.base} ${animation.duration}s ease-in-out infinite;\n}`;
            this.downloadFile(`${animation.id}.css`, css);
        },
        downloadFile(filename, content) {
            const blob = new Blob([content], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            a.click();
            URL.revokeObjectURL(url);
        },
        copyToClipboard(text) {
            navigator.clipboard.writeText(text);
        }
    };

    // ===== RENDER ENGINE =====
    const RenderEngine = {
        container: null,
        currentAnimations: [],
        init() {
            this.container = document.getElementById('animationGrid');
        },
        render(animations) {
            this.currentAnimations = animations;
            this.container.innerHTML = '';
            animations.forEach(animation => {
                this.container.appendChild(this.createCard(animation));
            });
        },
        createCard(animation) {
            const card = document.createElement('div');
            card.className = 'animation-card';
            const trendBadge = animation.trend ? '<span class="trend-badge">🔥 Trend</span>' : '';
            card.innerHTML = `
                <div class="animation-preview">
                    <div class="animation-text" data-animation="${animation.id}">NEPTUN PASHA</div>
                </div>
                <div class="animation-info">
                    <h3 class="animation-name">${animation.name}</h3>
                    <span class="animation-category">${animation.category}</span>
                    ${trendBadge}
                    <p class="animation-description">${animation.description}</p>
                </div>
                <div class="card-actions">
                    <button class="btn-small copy-css" data-id="${animation.id}">${I18nManager.t('copy')} CSS</button>
                    <button class="btn-small copy-html" data-id="${animation.id}">${I18nManager.t('copy')} HTML</button>
                    <button class="btn-small download-css" data-id="${animation.id}">${I18nManager.t('download')}</button>
                </div>
            `;
            const animText = card.querySelector('.animation-text');
            AnimationEngine.applyAnimation(animText, animation);
            card.querySelector('.copy-css').addEventListener('click', () => {
                const css = `.${animation.id} { animation: ${animation.base} ${animation.duration}s ease-in-out infinite; }`;
                ExportManager.copyToClipboard(css);
            });
            card.querySelector('.copy-html').addEventListener('click', () => {
                const html = `<div class="animation-text ${animation.id}">NEPTUN PASHA</div>`;
                ExportManager.copyToClipboard(html);
            });
            card.querySelector('.download-css').addEventListener('click', () => {
                ExportManager.exportAnimation(animation);
            });
            return card;
        }
    };

    // ===== UI CONTROLLER =====
    const UIController = {
        init() {
            this.setupStarfield();
            this.setupControls();
            this.setupModals();
            this.setupSearch();
            this.setupMaintenance();
        },
        setupStarfield() {
            const canvas = document.getElementById('starfield');
            const ctx = canvas.getContext('2d');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            const stars = Array.from({ length: 100 }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 1.5,
                speed: Math.random() * 0.5 + 0.1
            }));
            function animate() {
                ctx.fillStyle = 'rgba(10, 10, 18, 0.1)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                stars.forEach(star => {
                    ctx.beginPath();
                    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                    ctx.fillStyle = '#ffffff';
                    ctx.fill();
                    star.y += star.speed;
                    if (star.y > canvas.height) {
                        star.y = 0;
                        star.x = Math.random() * canvas.width;
                    }
                });
                requestAnimationFrame(animate);
            }
            animate();
            window.addEventListener('resize', () => {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            });
        },
        setupControls() {
            const speedControl = document.getElementById('speedControl');
            const speedValue = document.getElementById('speedValue');
            const glowControl = document.getElementById('glowControl');
            const textSizeControl = document.getElementById('textSizeControl');
            speedControl.addEventListener('input', (e) => {
                const value = e.target.value;
                document.documentElement.style.setProperty('--animation-speed', value);
                speedValue.textContent = `${value}x`;
            });
            glowControl.addEventListener('input', (e) => {
                document.documentElement.style.setProperty('--glow-intensity', e.target.value);
            });
            textSizeControl.addEventListener('input', (e) => {
                document.documentElement.style.setProperty('--text-size', e.target.value);
            });
            document.getElementById('randomBtn').addEventListener('click', () => {
                const random = ConfigManager.animations[Math.floor(Math.random() * ConfigManager.animations.length)];
                RenderEngine.render([random]);
            });
            document.getElementById('resetBtn').addEventListener('click', () => {
                speedControl.value = 1;
                glowControl.value = 1;
                textSizeControl.value = 1;
                document.documentElement.style.setProperty('--animation-speed', 1);
                document.documentElement.style.setProperty('--glow-intensity', 1);
                document.documentElement.style.setProperty('--text-size', 1);
                speedValue.textContent = '1x';
                RenderEngine.render(ConfigManager.animations);
            });
            document.getElementById('langToggle').addEventListener('click', () => {
                const newLang = I18nManager.currentLang === 'en' ? 'tr' : 'en';
                I18nManager.setLanguage(newLang);
            });
            document.getElementById('themeToggle').addEventListener('click', () => {
                document.getElementById('themeModal').classList.add('active');
                this.renderThemes();
            });
            document.getElementById('exportBtn').addEventListener('click', () => {
                document.getElementById('exportModal').classList.add('active');
            });
        },
        setupModals() {
            document.querySelectorAll('.modal-close').forEach(btn => {
                btn.addEventListener('click', () => {
                    btn.closest('.modal').classList.remove('active');
                });
            });
            document.querySelectorAll('.modal').forEach(modal => {
                modal.addEventListener('click', (e) => {
                    if (e.target === modal) modal.classList.remove('active');
                });
            });
            document.getElementById('applyCustomTheme').addEventListener('click', () => {
                const customVars = {
                    '--bg-color': document.getElementById('colorBg').value,
                    '--card-bg': document.getElementById('colorCard').value,
                    '--accent': document.getElementById('colorAccent').value,
                    '--text-color': document.getElementById('colorText').value
                };
                ThemeEngine.applyCustomTheme(customVars);
            });
            document.querySelectorAll('.export-option').forEach(btn => {
                btn.addEventListener('click', () => {
                    const type = btn.dataset.export;
                    if (type === 'all-css') {
                        ExportManager.exportAllCSS();
                    } else if (type === 'theme') {
                        const theme = ThemeEngine.exportTheme();
                        ExportManager.downloadFile('theme.json', theme);
                    } else if (type === 'plugin-template') {
                        const template = PluginManager.exportTemplate();
                        ExportManager.downloadFile('plugin-template.js', template);
                    }
                });
            });
        },
        renderThemes() {
            const themeList = document.getElementById('themeList');
            themeList.innerHTML = '';
            Object.entries(ThemeEngine.themes).forEach(([id, theme]) => {
                const item = document.createElement('div');
                item.className = 'theme-item';
                if (id === ThemeEngine.currentTheme) item.classList.add('active');
                item.textContent = theme.name;
                item.addEventListener('click', () => {
                    ThemeEngine.applyTheme(id);
                    this.renderThemes();
                });
                themeList.appendChild(item);
            });
        },
        setupSearch() {
            const searchInput = document.getElementById('searchInput');
            const categoryFilter = document.getElementById('categoryFilter');
            const sortSelect = document.getElementById('sortSelect');
            ConfigManager.categories.forEach(cat => {
                const option = document.createElement('option');
                option.value = cat;
                option.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
                categoryFilter.appendChild(option);
            });
            const filterAndRender = () => {
                let filtered = ConfigManager.animations;
                const searchTerm = searchInput.value.toLowerCase();
                if (searchTerm) {
                    filtered = filtered.filter(a => 
                        a.name.toLowerCase().includes(searchTerm) ||
                        a.description.toLowerCase().includes(searchTerm)
                    );
                }
                const category = categoryFilter.value;
                if (category !== 'all') {
                    filtered = filtered.filter(a => a.category === category);
                }
                const sort = sortSelect.value;
                if (sort === 'name') {
                    filtered.sort((a, b) => a.name.localeCompare(b.name));
                } else if (sort === 'category') {
                    filtered.sort((a, b) => a.category.localeCompare(b.category));
                }
                RenderEngine.render(filtered);
            };
            searchInput.addEventListener('input', filterAndRender);
            categoryFilter.addEventListener('change', filterAndRender);
            sortSelect.addEventListener('change', filterAndRender);
        },
        setupMaintenance() {
            document.getElementById('maintenanceAccess').addEventListener('click', () => {
                document.getElementById('maintenanceModal').classList.add('active');
            });
            
            document.getElementById('maintenanceSubmit').addEventListener('click', () => {
                const password = document.getElementById('maintenancePassword').value;
                if (password === '258852') {
                    document.getElementById('maintenanceContent').style.display = 'block';
                    document.getElementById('maintenancePassword').style.display = 'none';
                    document.getElementById('maintenanceSubmit').style.display = 'none';
                } else {
                    alert('Incorrect password');
                }
            });
            
            // Kişisel Kullanım butonuna tıklama
            document.addEventListener('click', (e) => {
                if (e.target.id === 'personalUseBtn') {
                    document.getElementById('mainMenu').style.display = 'none';
                    document.getElementById('personalSection').style.display = 'block';
                }
            });
            
            // Akıllı Tahta butonuna tıklama
            document.addEventListener('click', (e) => {
                if (e.target.id === 'smartBoardBtn') {
                    document.getElementById('mainMenu').style.display = 'none';
                    document.getElementById('smartBoardSection').style.display = 'block';
                }
            });
            
            // Kişisel Kullanım şifre kontrolü
            document.addEventListener('click', (e) => {
                if (e.target.id === 'personalSubmit') {
                    const password = document.getElementById('personalPassword').value;
                    if (password === '555555') {
                        // API İçeriğini Göster
                        const personalLogin = document.getElementById('personalLogin'); const apiContent = document.getElementById('apiContent'); if (personalLogin) personalLogin.style.display = 'none'; if (apiContent) apiContent.style.display = 'block'; fetchNewImage();
                    } else {
                        alert('Yanlış şifre!');
                    }
                }
            });
            
            // Akıllı Tahta şifre kontrolü
            document.addEventListener('click', (e) => {
                if (e.target.id === 'smartBoardSubmit') {
                    const password = document.getElementById('smartBoardPassword').value;
                    if (password === '444444') {
                        alert('Akıllı Tahta modu aktif! 👌');
                        // Buraya akıllı tahta için özel fonksiyonlar ekleyebilirsin
                    } else {
                        alert('Yanlış şifre!');
                    }
                }
            });
        }
    };

    // ===== INITIALIZATION =====
    document.addEventListener('DOMContentLoaded', () => {
        ConfigManager.generateAnimations();
        AnimationEngine.init();
        ThemeEngine.init();
        I18nManager.init();
        RenderEngine.init();
        UIController.init();
        RenderEngine.render(ConfigManager.animations);
    });

            const fetchNewImage = async () => {
                const apiTypeSelect = document.getElementById('apiTypeSelect');
                const imageDisplay = document.getElementById('imageDisplay');
                if (!apiTypeSelect || !imageDisplay) return;
                
                const type = apiTypeSelect.value;
                imageDisplay.innerHTML = '<p style="color: var(--accent); animation: pulse 1s infinite;">Yükleniyor...</p>';
                
                try {
                    const response = await fetch(`https://nekobot.xyz/api/image?type=${type}`);
                    const data = await response.json();
                    if (data.success) {
                        imageDisplay.innerHTML = `<img src="${data.message}" style="max-width: 100%; max-height: 400px; border-radius: 4px; box-shadow: 0 0 15px var(--accent);">`;
                    } else {
                        imageDisplay.innerHTML = '<p style="color: #ff6b6b;">Görsel yüklenemedi.</p>';
                    }
                } catch (error) {
                    console.error('API Error:', error);
                    imageDisplay.innerHTML = '<p style="color: #ff6b6b;">Hata oluştu.</p>';
                }
            };

            document.addEventListener('click', (e) => {
                if (e.target.id === 'fetchApiImage') {
                    fetchNewImage();
                }
            });

})();
