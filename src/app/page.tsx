import Link from 'next/link'
import { MessageSquare, Users, Zap, Shield, Hash, MessageCircle } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-8 h-8 text-indigo-400" />
          <span className="text-xl font-bold">ChatSpace</span>
        </div>
        <div className="flex gap-4">
          <Link href="/auth/login" className="px-4 py-2 text-gray-300 hover:text-white transition-colors">
            Sign In
          </Link>
          <Link href="/auth/register" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg font-medium transition-colors">
            Get Started
          </Link>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-8 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-800/40 px-4 py-2 rounded-full text-indigo-300 text-sm mb-8">
          <Zap className="w-4 h-4" />
          Real-time Communication
        </div>
        <h1 className="text-6xl font-bold mb-6 leading-tight">
          Chat in Real Time,{' '}
          <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Together
          </span>
        </h1>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Connect your team with instant messaging, organized channels, and seamless direct messages — all powered by Socket.io.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/auth/register"
            className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-cyan-600 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg"
          >
            Start Chatting Free
          </Link>
          <Link
            href="/auth/login"
            className="px-8 py-4 border border-white/20 rounded-xl font-semibold text-lg hover:bg-white/10 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: <Hash className="w-6 h-6" />, title: 'Organized Channels', desc: 'Create topic-based channels to keep conversations focused and organized.', color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
            { icon: <MessageCircle className="w-6 h-6" />, title: 'Direct Messages', desc: 'Send private one-on-one messages to any team member instantly.', color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
            { icon: <Zap className="w-6 h-6" />, title: 'Real-time Updates', desc: 'Messages appear instantly using Socket.io WebSocket connections.', color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
            { icon: <Users className="w-6 h-6" />, title: 'Team Collaboration', desc: 'Invite team members and manage channel membership easily.', color: 'text-green-400', bg: 'bg-green-500/10' },
            { icon: <MessageSquare className="w-6 h-6" />, title: 'Typing Indicators', desc: 'See when someone is typing a message in real time.', color: 'text-purple-400', bg: 'bg-purple-500/10' },
            { icon: <Shield className="w-6 h-6" />, title: 'Secure & Private', desc: 'Authentication with NextAuth and encrypted passwords.', color: 'text-pink-400', bg: 'bg-pink-500/10' },
          ].map((f, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className={`inline-flex p-3 rounded-xl ${f.bg} ${f.color} mb-4`}>{f.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-gray-500 text-sm">
        © 2024 ChatSpace. Real-time communication for modern teams.
      </footer>
    </div>
  )
}