'use client'

import { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { User, Wallet, MessageCircle, Globe, Edit3, Save, X, Upload, Camera } from 'lucide-react'
import Image from 'next/image'
import { translations, Translations } from '@/lib/translations'

interface ProfileProps {
  onClose: () => void
}

export function Profile({ onClose }: ProfileProps) {
  const { data: session, update } = useSession()
  const [isEditing, setIsEditing] = useState(false)
  const [currentLang, setCurrentLang] = useState<'en' | 'zh'>('en')
  const [t, setT] = useState<Translations>(translations.en)
  const [formData, setFormData] = useState({
    name: session?.user?.name || '',
    email: session?.user?.email || '',
    image: session?.user?.image || '',
    evmAddress: session?.user?.evmAddress || '',
    farcasterId: session?.user?.farcasterId || '',
    bio: session?.user?.bio || '',
    website: session?.user?.website || '',
  })
  const [showAvatarSelector, setShowAvatarSelector] = useState(false)

  // 默认头像选项
  const defaultAvatars = [
    { id: 'avatar1', src: '/avatars/avatar1.svg', name: 'Avatar 1' },
    { id: 'avatar2', src: '/avatars/avatar2.svg', name: 'Avatar 2' },
    { id: 'avatar3', src: '/avatars/avatar3.svg', name: 'Avatar 3' },
    { id: 'avatar4', src: '/avatars/avatar4.svg', name: 'Avatar 4' },
    { id: 'avatar5', src: '/avatars/avatar5.svg', name: 'Avatar 5' },
    { id: 'avatar6', src: '/avatars/avatar6.svg', name: 'Avatar 6' },
  ]

  // 从localStorage加载语言设置
  useEffect(() => {
    const savedLang = localStorage.getItem('skr-ai-language') as 'en' | 'zh'
    if (savedLang) {
      setCurrentLang(savedLang)
      setT(translations[savedLang])
    }
  }, [])

  // 监听语言变化
  useEffect(() => {
    const handleLanguageChange = () => {
      const savedLang = localStorage.getItem('skr-ai-language') as 'en' | 'zh'
      if (savedLang && savedLang !== currentLang) {
        setCurrentLang(savedLang)
        setT(translations[savedLang])
      }
    }
    
    window.addEventListener('storage', handleLanguageChange)
    return () => window.removeEventListener('storage', handleLanguageChange)
  }, [currentLang])

  const handleSave = async () => {
    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        await update()
        setIsEditing(false)
        setShowAvatarSelector(false)
      }
    } catch (error) {
      console.error('Failed to update profile:', error)
    }
  }

  const handleCancel = () => {
    setFormData({
      name: session?.user?.name || '',
      email: session?.user?.email || '',
      image: session?.user?.image || '',
      evmAddress: session?.user?.evmAddress || '',
      farcasterId: session?.user?.farcasterId || '',
      bio: session?.user?.bio || '',
      website: session?.user?.website || '',
    })
    setIsEditing(false)
    setShowAvatarSelector(false)
  }

  const handleAvatarSelect = (avatarSrc: string) => {
    setFormData({ ...formData, image: avatarSrc })
    setShowAvatarSelector(false)
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setFormData({ ...formData, image: result })
      }
      reader.readAsDataURL(file)
    }
  }

  if (!session) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
      <div className="rounded-3xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto
                    bg-white/40 backdrop-blur-2xl backdrop-saturate-150
                    border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.15)]">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{t.personalInfo}</h2>
              <p className="text-sm text-gray-600">{session.user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isEditing ? (
              <>
                <button
                  onClick={handleSave}
                  className="p-2 rounded-xl bg-green-500/20 hover:bg-green-500/30 transition-colors"
                >
                  <Save className="w-5 h-5 text-green-600" />
                </button>
                <button
                  onClick={handleCancel}
                  className="p-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 transition-colors"
                >
                  <X className="w-5 h-5 text-red-600" />
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-2 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 transition-colors"
                >
                  <Edit3 className="w-5 h-5 text-blue-600" />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-gray-500/20 hover:bg-gray-500/30 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Profile Picture Section */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative w-24 h-24 mb-4">
            <Image
              src={formData.image || '/default-avatar.svg'}
              alt="Profile Avatar"
              width={96}
              height={96}
              className="rounded-full object-cover border-2 border-blue-400"
            />
            {isEditing && (
              <div className="absolute bottom-0 right-0 flex gap-1">
                <button
                  onClick={() => setShowAvatarSelector(true)}
                  className="p-1 bg-blue-500 rounded-full text-white hover:bg-blue-600 transition-colors"
                  title={t.chooseDefaultAvatar}
                >
                  <Camera className="w-4 h-4" />
                </button>
                <label className="p-1 bg-green-500 rounded-full text-white hover:bg-green-600 transition-colors cursor-pointer">
                  <Upload className="w-4 h-4" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
            )}
          </div>
          <h3 className="text-xl font-semibold text-gray-900">{formData.name || t.notSet}</h3>
        </div>

        {/* Avatar Selector Modal */}
        {showAvatarSelector && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[10000] flex items-center justify-center p-4">
            <div className="rounded-2xl p-6 w-full max-w-md
                          bg-white/40 backdrop-blur-2xl backdrop-saturate-150
                          border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.15)]">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">{t.chooseDefaultAvatar}</h3>
              <div className="grid grid-cols-3 gap-4 mb-4">
                {defaultAvatars.map((avatar) => (
                  <button
                    key={avatar.id}
                    onClick={() => handleAvatarSelect(avatar.src)}
                    className="p-2 rounded-xl hover:bg-blue-500/20 transition-colors"
                  >
                    <Image
                      src={avatar.src}
                      alt={avatar.name}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full"
                    />
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowAvatarSelector(false)}
                className="w-full py-2 rounded-xl bg-gray-500/20 hover:bg-gray-500/30 transition-colors text-gray-700"
              >
                {t.cancel}
              </button>
            </div>
          </div>
        )}

        {/* Editable Fields */}
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.name}</label>
            {isEditing ? (
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-3 rounded-xl bg-white/50 backdrop-blur-2xl backdrop-saturate-150
                          border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.12)]
                          focus:outline-none focus:bg-white/60 focus:shadow-[0_8px_32px_rgba(0,0,0,0.15)]
                          transition-all duration-300"
                placeholder={t.name}
              />
            ) : (
              <p className="p-3 rounded-xl bg-white/50 backdrop-blur-2xl backdrop-saturate-150
                          border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.12)] text-gray-800">
                {formData.name || t.notSet}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.email}</label>
            <p className="p-3 rounded-xl bg-white/50 backdrop-blur-2xl backdrop-saturate-150
                        border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.12)] text-gray-800">
              {formData.email}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.evmAddress}</label>
            {isEditing ? (
              <input
                type="text"
                value={formData.evmAddress}
                onChange={(e) => setFormData({ ...formData, evmAddress: e.target.value })}
                className="w-full p-3 rounded-xl bg-white/50 backdrop-blur-2xl backdrop-saturate-150
                          border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.12)]
                          focus:outline-none focus:bg-white/60 focus:shadow-[0_8px_32px_rgba(0,0,0,0.15)]
                          transition-all duration-300"
                placeholder="0x..."
              />
            ) : (
              <p className="p-3 rounded-xl bg-white/50 backdrop-blur-2xl backdrop-saturate-150
                          border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.12)] text-gray-800 flex items-center gap-2">
                <Wallet className="w-4 h-4 text-gray-500" />
                {formData.evmAddress || t.notSet}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.farcasterId}</label>
            {isEditing ? (
              <input
                type="text"
                value={formData.farcasterId}
                onChange={(e) => setFormData({ ...formData, farcasterId: e.target.value })}
                className="w-full p-3 rounded-xl bg-white/50 backdrop-blur-2xl backdrop-saturate-150
                          border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.12)]
                          focus:outline-none focus:bg-white/60 focus:shadow-[0_8px_32px_rgba(0,0,0,0.15)]
                          transition-all duration-300"
                placeholder="Farcaster ID"
              />
            ) : (
              <p className="p-3 rounded-xl bg-white/50 backdrop-blur-2xl backdrop-saturate-150
                          border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.12)] text-gray-800 flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-gray-500" />
                {formData.farcasterId || t.notSet}
              </p>
            )}
          </div>


          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.bio}</label>
            {isEditing ? (
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="w-full p-3 rounded-xl bg-white/50 backdrop-blur-2xl backdrop-saturate-150
                          border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.12)]
                          focus:outline-none focus:bg-white/60 focus:shadow-[0_8px_32px_rgba(0,0,0,0.15)]
                          transition-all duration-300"
                rows={3}
                placeholder={t.bio}
              />
            ) : (
              <p className="p-3 rounded-xl bg-white/50 backdrop-blur-2xl backdrop-saturate-150
                          border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.12)] text-gray-800">
                {formData.bio || t.notSet}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.website}</label>
            {isEditing ? (
              <input
                type="url"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                className="w-full p-3 rounded-xl bg-white/50 backdrop-blur-2xl backdrop-saturate-150
                          border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.12)]
                          focus:outline-none focus:bg-white/60 focus:shadow-[0_8px_32px_rgba(0,0,0,0.15)]
                          transition-all duration-300"
                placeholder="https://yourwebsite.com"
              />
            ) : (
              <p className="p-3 rounded-xl bg-white/50 backdrop-blur-2xl backdrop-saturate-150
                          border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.12)] text-gray-800 flex items-center gap-2">
                <Globe className="w-4 h-4 text-gray-500" />
                {formData.website || t.notSet}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center pt-4 border-t border-white/20">
          <button
            onClick={() => signOut()}
            className="px-4 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 transition-colors text-red-600 flex items-center gap-2"
          >
            <X className="w-4 h-4" />
            {t.logout}
          </button>
          <p className="text-xs text-gray-500">
            {t.lastUpdated}: {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  )
}