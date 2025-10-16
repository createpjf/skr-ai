'use client'

import { useSession, signOut } from 'next-auth/react'
import { User, LogIn, LogOut, Settings } from 'lucide-react'
import { useState } from 'react'
import { Profile } from './Profile'
import { useRouter } from 'next/navigation'

export function AuthButton() {
  const { data: session, status } = useSession()
  const [showProfile, setShowProfile] = useState(false)
  const router = useRouter()

  if (status === 'loading') {
    return (
      <div className="w-10 h-10 rounded-xl liquid-button animate-pulse">
        <div className="w-6 h-6 bg-gray-300 rounded"></div>
      </div>
    )
  }

  if (session) {
    return (
      <>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowProfile(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-2xl font-medium transition-all duration-200
                      bg-white/50 backdrop-blur-2xl backdrop-saturate-150 border border-white/60
                      shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:bg-white/60 hover:shadow-[0_8px_32px_rgba(0,0,0,0.15)]
                      active:scale-95 text-gray-700"
          >
                <img
                  src={session.user.image || '/default-avatar.svg'}
                  alt="Profile"
                  className="w-6 h-6 rounded-full"
                />
            <span className="hidden sm:inline text-sm font-medium text-gray-700">
              {session.user.name || session.user.email}
            </span>
            <Settings className="w-4 h-4 text-gray-500" />
          </button>
        </div>
        
        {showProfile && (
          <Profile onClose={() => setShowProfile(false)} />
        )}
      </>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => router.push('/auth/signin')}
        className="flex items-center gap-2 px-4 py-2 rounded-2xl font-medium transition-all duration-200
                  bg-white/50 backdrop-blur-2xl backdrop-saturate-150 border border-white/60
                  shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:bg-white/60 hover:shadow-[0_8px_32px_rgba(0,0,0,0.15)]
                  active:scale-95 text-gray-700 relative z-50"
        style={{ pointerEvents: 'auto' }}
      >
        <LogIn className="w-4 h-4" />
        <span className="text-sm font-medium">登录</span>
      </button>
    </div>
  )
}
