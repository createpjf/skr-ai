'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { Chrome, Twitter, Mail, Lock, User, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function SignInPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      if (isLogin) {
        // 登录
        const result = await signIn('credentials', {
          email: formData.email,
          password: formData.password,
          redirect: false,
        })

        if (result?.error) {
          setError('Invalid email or password')
        } else {
          window.location.href = '/'
        }
      } else {
        // 注册
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match')
          return
        }

        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            password: formData.password,
          }),
        })

        const data = await response.json()

        if (response.ok) {
          // 注册成功后自动登录
          const result = await signIn('credentials', {
            email: formData.email,
            password: formData.password,
            redirect: false,
          })

          if (result?.error) {
            setError('Registration successful but login failed')
          } else {
            window.location.href = '/'
          }
        } else {
          setError(data.error || 'Registration failed')
        }
      }
    } catch (error) {
      setError('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 relative overflow-hidden flex items-center justify-center p-8 font-sans">
      {/* iOS风格光晕背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-indigo-50/60 to-purple-50/80"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-violet-300/40 to-blue-300/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-purple-300/40 to-pink-300/40 rounded-full blur-3xl"></div>

      <div className="relative z-10 w-full max-w-md">
        <div className="rounded-3xl p-8 w-full text-center
                      bg-white/40 backdrop-blur-2xl backdrop-saturate-150
                      border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.15)]">
          
          {/* 返回按钮 */}
          <div className="text-left mb-6">
            <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              返回首页
            </Link>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            {isLogin ? '登录 Skr.AI' : '注册 Skr.AI'}
          </h1>
          <p className="text-gray-600 mb-8">
            {isLogin ? '欢迎回来' : '创建您的账户'}
          </p>

          {/* 邮箱密码表单 */}
          <form onSubmit={handleSubmit} className="space-y-4 mb-6">
            {!isLogin && (
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  placeholder="姓名"
                  value={formData.name}
                  onChange={handleInputChange}
                  required={!isLogin}
                  className="w-full pl-12 pr-4 py-3 rounded-2xl
                            bg-white/50 backdrop-blur-2xl backdrop-saturate-150
                            border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.12)]
                            focus:outline-none focus:bg-white/60 focus:shadow-[0_8px_32px_rgba(0,0,0,0.15)]
                            transition-all duration-300"
                />
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                name="email"
                placeholder="邮箱地址"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full pl-12 pr-4 py-3 rounded-2xl
                          bg-white/50 backdrop-blur-2xl backdrop-saturate-150
                          border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.12)]
                          focus:outline-none focus:bg-white/60 focus:shadow-[0_8px_32px_rgba(0,0,0,0.15)]
                          transition-all duration-300"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                name="password"
                placeholder="密码"
                value={formData.password}
                onChange={handleInputChange}
                required
                className="w-full pl-12 pr-4 py-3 rounded-2xl
                          bg-white/50 backdrop-blur-2xl backdrop-saturate-150
                          border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.12)]
                          focus:outline-none focus:bg-white/60 focus:shadow-[0_8px_32px_rgba(0,0,0,0.15)]
                          transition-all duration-300"
              />
            </div>

            {!isLogin && (
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="确认密码"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required={!isLogin}
                  className="w-full pl-12 pr-4 py-3 rounded-2xl
                            bg-white/50 backdrop-blur-2xl backdrop-saturate-150
                            border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.12)]
                            focus:outline-none focus:bg-white/60 focus:shadow-[0_8px_32px_rgba(0,0,0,0.15)]
                            transition-all duration-300"
                />
              </div>
            )}

            {error && (
              <div className="text-red-500 text-sm text-center">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-2xl font-medium transition-all duration-200
                        bg-white/50 backdrop-blur-2xl backdrop-saturate-150 border border-white/60
                        shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:bg-white/60 hover:shadow-[0_8px_32px_rgba(0,0,0,0.15)]
                        active:scale-95 text-gray-700 disabled:opacity-50"
            >
              {isLoading ? '处理中...' : (isLogin ? '登录' : '注册')}
            </button>
          </form>

          {/* 切换登录/注册 */}
          <div className="text-center mb-6">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-blue-600 hover:underline text-sm"
            >
              {isLogin ? '没有账户？点击注册' : '已有账户？点击登录'}
            </button>
          </div>

          {/* 分隔线 */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white/40 text-gray-500">或</span>
            </div>
          </div>

          {/* OAuth 登录 */}
          <div className="space-y-4">
            <button
              onClick={() => signIn('google', { callbackUrl: '/' })}
              className="w-full flex items-center justify-center gap-3 px-6 py-3 rounded-2xl font-medium transition-all duration-200
                        bg-white/50 backdrop-blur-2xl backdrop-saturate-150 border border-white/60
                        shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:bg-white/60 hover:shadow-[0_8px_32px_rgba(0,0,0,0.15)]
                        active:scale-95 text-gray-700"
            >
              <Chrome className="w-5 h-5" />
              <span className="text-lg font-medium">使用 Google 登录</span>
            </button>

            <button
              onClick={() => signIn('twitter', { callbackUrl: '/' })}
              className="w-full flex items-center justify-center gap-3 px-6 py-3 rounded-2xl font-medium transition-all duration-200
                        bg-white/50 backdrop-blur-2xl backdrop-saturate-150 border border-white/60
                        shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:bg-white/60 hover:shadow-[0_8px_32px_rgba(0,0,0,0.15)]
                        active:scale-95 text-gray-700"
            >
              <Twitter className="w-5 h-5" />
              <span className="text-lg font-medium">使用 X (Twitter) 登录</span>
            </button>
          </div>

          <p className="text-sm text-gray-500 mt-8">
            通过登录，您同意我们的 <a href="#" className="text-blue-600 hover:underline">服务条款</a> 和 <a href="#" className="text-blue-600 hover:underline">隐私政策</a>。
          </p>
        </div>
      </div>
    </div>
  )
}