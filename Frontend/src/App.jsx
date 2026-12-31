
import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Eye,
  EyeOff,
  GraduationCap,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'

import DashboardLayout from './layouts/DashboardLayout'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState('student')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = (event) => {
    event.preventDefault()

    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.')
      return
    }

    setError('')
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setEmail('')
    setPassword('')
    setSelectedRole('student')
    setError('')
  }

  if (isLoggedIn) {
    return (
      <DashboardLayout
        role={selectedRole}
        user={{
          name: email.split('@')[0],
          email: email,
          role: selectedRole,
        }}
        onLogout={handleLogout}
      />
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl grid md:grid-cols-2">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-700 p-12 text-white">
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white/15 p-3">
                <BookOpen size={28} />
              </div>
              <span className="text-2xl font-bold">CASEFLOW AI</span>
            </div>

            <div className="mt-24">
              <div className="mb-5 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm">
                <Sparkles size={16} className="mr-2" />
                AI-Powered Academic Platform
              </div>

              <h1 className="text-4xl font-bold leading-tight">
                Smarter Case Studies.
                <br />
                Better Learning.
              </h1>

              <p className="mt-5 max-w-sm text-indigo-100 leading-7">
                Manage assignments, submit case studies and evaluate academic
                performance through one intelligent platform.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm text-indigo-100">
            <ShieldCheck size={20} />
            Academic Management System
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center justify-center p-7 sm:p-12">
          <div className="w-full max-w-md">

            <div className="mb-8">
              <div className="mb-5 inline-flex rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <GraduationCap size={28} />
              </div>

              <h2 className="text-3xl font-bold text-slate-900">
                Welcome Back!
              </h2>

              <p className="mt-2 text-slate-500">
                Sign in to continue to your CASEFLOW AI account.
              </p>
            </div>

            <form onSubmit={handleLogin}>

              {/* Role Selection */}
              <label className="mb-3 block text-sm font-semibold text-slate-700">
                Select your role
              </label>

              <div className="mb-6 grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedRole('student')}
                  className={`rounded-xl border p-3 text-center transition ${
                    selectedRole === 'student'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                      : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <GraduationCap className="mx-auto mb-2" size={21} />
                  <span className="text-xs font-semibold">Student</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedRole('teacher')}
                  className={`rounded-xl border p-3 text-center transition ${
                    selectedRole === 'teacher'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                      : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <Users className="mx-auto mb-2" size={21} />
                  <span className="text-xs font-semibold">Teacher</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedRole('admin')}
                  className={`rounded-xl border p-3 text-center transition ${
                    selectedRole === 'admin'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                      : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <ShieldCheck className="mx-auto mb-2" size={21} />
                  <span className="text-xs font-semibold">HOD / Admin</span>
                </button>
              </div>

              {/* Email */}
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>

              <div className="mb-5 flex items-center rounded-xl border border-slate-200 px-4 focus-within:border-indigo-500">
                <Mail size={19} className="text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                />
              </div>

              {/* Password */}
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </label>

              <div className="mb-5 flex items-center rounded-xl border border-slate-200 px-4 focus-within:border-indigo-500">
                <LockKeyhole size={19} className="text-slate-400" />

                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-indigo-600"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              {error && (
                <p className="mb-4 text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white transition hover:bg-indigo-700"
              >
                Sign In
                <ArrowRight size={19} />
              </button>

              <p className="mt-6 text-center text-xs text-slate-400">
                Frontend demonstration only. Authentication will be connected
                during the backend development phase.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
