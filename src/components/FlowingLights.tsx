'use client'

import { useEffect, useRef } from 'react'

interface LightProps {
  size: number
  duration: number
  delay: number
  color: string
  opacity: number
  x: number
  y: number
}

function Light({ size, duration, delay, color, opacity, x, y }: LightProps) {
  const lightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (lightRef.current) {
      lightRef.current.style.animationDelay = `${delay}s`
    }
  }, [delay])

  return (
    <div
      ref={lightRef}
      className="absolute rounded-full blur-sm animate-pulse"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        left: `${x}%`,
        top: `${y}%`,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        opacity: opacity,
        animation: `float ${duration}s ease-in-out infinite`,
        filter: 'blur(1px)',
      }}
    />
  )
}

export function FlowingLights() {
  const lights = [
    // 主要光效
    { size: 120, duration: 8, delay: 0, color: 'rgba(59, 130, 246, 0.3)', opacity: 0.6, x: 10, y: 20 },
    { size: 80, duration: 12, delay: 2, color: 'rgba(168, 85, 247, 0.4)', opacity: 0.5, x: 85, y: 15 },
    { size: 100, duration: 10, delay: 4, color: 'rgba(34, 197, 94, 0.3)', opacity: 0.4, x: 20, y: 70 },
    { size: 90, duration: 14, delay: 1, color: 'rgba(251, 146, 60, 0.3)', opacity: 0.5, x: 75, y: 80 },
    
    // 次要光效
    { size: 60, duration: 6, delay: 3, color: 'rgba(236, 72, 153, 0.2)', opacity: 0.3, x: 50, y: 10 },
    { size: 70, duration: 9, delay: 5, color: 'rgba(14, 165, 233, 0.2)', opacity: 0.3, x: 90, y: 60 },
    { size: 50, duration: 7, delay: 1.5, color: 'rgba(245, 158, 11, 0.2)', opacity: 0.3, x: 5, y: 50 },
    { size: 65, duration: 11, delay: 3.5, color: 'rgba(139, 92, 246, 0.2)', opacity: 0.3, x: 60, y: 90 },
    
    // 微光效
    { size: 40, duration: 5, delay: 0.5, color: 'rgba(255, 255, 255, 0.1)', opacity: 0.2, x: 30, y: 30 },
    { size: 35, duration: 8, delay: 2.5, color: 'rgba(255, 255, 255, 0.1)', opacity: 0.2, x: 70, y: 40 },
    { size: 45, duration: 6, delay: 4.5, color: 'rgba(255, 255, 255, 0.1)', opacity: 0.2, x: 15, y: 85 },
    { size: 30, duration: 9, delay: 1.2, color: 'rgba(255, 255, 255, 0.1)', opacity: 0.2, x: 95, y: 25 },
  ]

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {lights.map((light, index) => (
        <Light
          key={index}
          size={light.size}
          duration={light.duration}
          delay={light.delay}
          color={light.color}
          opacity={light.opacity}
          x={light.x}
          y={light.y}
        />
      ))}
      
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
          }
          25% {
            transform: translate(20px, -30px) scale(1.1);
            opacity: 0.6;
          }
          50% {
            transform: translate(-15px, -20px) scale(0.9);
            opacity: 0.8;
          }
          75% {
            transform: translate(30px, 10px) scale(1.05);
            opacity: 0.4;
          }
        }
      `}</style>
    </div>
  )
}

// 粒子光效组件
export function ParticleLights() {
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 12 + 8, // 更大的粒子 (8-20px)
    duration: Math.random() * 20 + 15, // 更慢的动画 (15-35秒)
    delay: Math.random() * 10, // 更长的延迟
    x: Math.random() * 100,
    y: Math.random() * 100,
    color: `hsl(${Math.random() * 60 + 200}, 70%, 60%)`,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            background: `radial-gradient(circle, ${particle.color} 0%, transparent 70%)`,
            opacity: 0.4,
            animation: `floatParticle ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`,
            filter: 'blur(1px)',
            boxShadow: `0 0 ${particle.size * 3}px ${particle.color}`,
          }}
        />
      ))}
      
      <style jsx>{`
        @keyframes floatParticle {
          0% {
            transform: translate(0, 0) scale(0.8) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.4;
          }
          25% {
            transform: translate(30px, -20px) scale(1.1) rotate(90deg);
            opacity: 0.6;
          }
          50% {
            transform: translate(-20px, -40px) scale(0.9) rotate(180deg);
            opacity: 0.8;
          }
          75% {
            transform: translate(40px, -10px) scale(1.05) rotate(270deg);
            opacity: 0.5;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translate(60px, -60px) scale(0.7) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}

// 波浪光效组件
export function WaveLights() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="absolute w-full h-full"
          style={{
            background: `
              radial-gradient(ellipse at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 20%, rgba(168, 85, 247, 0.1) 0%, transparent 50%),
              radial-gradient(ellipse at 40% 80%, rgba(34, 197, 94, 0.1) 0%, transparent 50%)
            `,
            animation: 'wave 20s ease-in-out infinite',
          }}
        />
        <div
          className="absolute w-full h-full"
          style={{
            background: `
              radial-gradient(ellipse at 60% 30%, rgba(251, 146, 60, 0.08) 0%, transparent 60%),
              radial-gradient(ellipse at 10% 70%, rgba(236, 72, 153, 0.08) 0%, transparent 60%)
            `,
            animation: 'wave 25s ease-in-out infinite reverse',
          }}
        />
      </div>
      
      <style jsx>{`
        @keyframes wave {
          0%, 100% {
            transform: scale(1) rotate(0deg);
            opacity: 0.3;
          }
          25% {
            transform: scale(1.1) rotate(1deg);
            opacity: 0.6;
          }
          50% {
            transform: scale(0.9) rotate(-1deg);
            opacity: 0.4;
          }
          75% {
            transform: scale(1.05) rotate(0.5deg);
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  )
}
