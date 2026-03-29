/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Home, 
  FileText, 
  CheckSquare, 
  Calendar, 
  BarChart2, 
  PlusCircle, 
  Search, 
  Bell, 
  PlayCircle, 
  ArrowRight,
  CheckCircle2,
  Quote
} from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-surface-container-low h-screen sticky top-0 p-6 border-r border-outline-variant/10">
        <div className="mb-10">
          <h2 className="font-headline font-extrabold text-xl tracking-tight">StudyHub LK</h2>
          <p className="text-xs text-secondary font-medium mt-1">The Mindful Scholar</p>
        </div>

        <nav className="flex-1 space-y-2">
          <NavItem icon={<Home size={20} />} label="Home" active />
          <NavItem icon={<FileText size={20} />} label="Notes" />
          <NavItem icon={<CheckSquare size={20} />} label="Tasks" />
          <NavItem icon={<Calendar size={20} />} label="Timetable" />
          <NavItem icon={<BarChart2 size={20} />} label="Progress" />
        </nav>

        <button className="mt-8 w-full bg-linear-to-br from-primary to-primary-container text-white p-4 rounded-xl shadow-lg hover:scale-[1.02] transition-all font-semibold flex items-center justify-center gap-2">
          <PlusCircle size={20} />
          New Study Session
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navigation */}
        <header className="glass sticky top-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 border-b border-outline-variant/10">
          <div className="flex items-center gap-8">
            <h2 className="md:hidden font-headline font-bold text-lg">StudyHub LK</h2>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-primary font-semibold">Home</a>
              <a href="#" className="text-secondary hover:text-on-surface transition-colors">Notes</a>
              <a href="#" className="text-secondary hover:text-on-surface transition-colors">Videos</a>
              <a href="#" className="text-secondary hover:text-on-surface transition-colors">Tasks</a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-secondary hover:bg-surface-container rounded-full transition-colors">
              <Search size={20} />
            </button>
            <button className="p-2 text-secondary hover:bg-surface-container rounded-full transition-colors">
              <Bell size={20} />
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
              <img 
                src="https://picsum.photos/seed/student/100/100" 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </header>

        <main className="px-6 md:px-12 py-10 max-w-7xl mx-auto w-full">
          {/* Welcome Section */}
          <section className="mb-12">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-headline font-extrabold tracking-tight mb-3"
            >
              Welcome back, Student!
            </motion.h1>
            <p className="text-secondary text-lg">Your academic journey continues here. Let's make today productive.</p>
          </section>

          {/* Bento Grid Quick Access */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <QuickAccessCard 
              icon={<FileText className="text-primary" size={28} />}
              title="Notes"
              description="Review your lecture summaries and research materials."
              actionLabel="Open Vault"
              bgColor="bg-blue-50"
            />
            <QuickAccessCard 
              icon={<PlayCircle className="text-tertiary-dim" size={28} />}
              title="Videos"
              description="Watch recorded tutorials and visual study guides."
              actionLabel="Continue Watching"
              bgColor="bg-tertiary-container"
            />
            <QuickAccessCard 
              icon={<CheckSquare className="text-secondary" size={28} />}
              title="Tasks"
              description="Keep track of upcoming deadlines and study goals."
              actionLabel="View Checklist"
              bgColor="bg-surface-container"
            />
          </section>

          {/* Motivational Quote Section */}
          <section className="flex flex-col lg:flex-row gap-10 items-center mb-16">
            <div className="w-full lg:w-3/5 bg-surface-container-low rounded-3xl p-10 md:p-16 relative overflow-hidden">
              <Quote className="absolute top-8 right-8 text-primary/10 w-24 h-24" />
              <blockquote className="text-2xl md:text-3xl font-headline font-semibold leading-tight mb-8 relative z-10">
                "The future belongs to those who believe in the beauty of their dreams."
              </blockquote>
              <cite className="text-secondary font-medium not-italic block">— Eleanor Roosevelt</cite>
            </div>
            <div className="w-full lg:w-2/5">
              <div className="rounded-3xl overflow-hidden ambient-shadow grayscale hover:grayscale-0 transition-all duration-700 aspect-video lg:aspect-square">
                <img 
                  src="https://picsum.photos/seed/study/800/800" 
                  alt="Study space" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </section>

          {/* Today's Focus Section */}
          <section className="bg-surface-container-lowest rounded-3xl p-8 md:p-10 ambient-shadow border border-outline-variant/5">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-headline font-bold">Today's Focus</h2>
              <span className="px-4 py-1.5 bg-tertiary-container text-on-tertiary-container rounded-full text-[10px] font-bold tracking-widest uppercase">
                Productive Day
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <FocusItem 
                label="Upcoming Exam"
                title="Advanced Psychology"
                detail="Preparation Level: 75% complete"
                color="bg-primary"
              />
              <FocusItem 
                label="Next Task"
                title="Final Essay Draft"
                detail="Due in 2 days — 1,200 words remaining"
                color="bg-secondary"
              />
            </div>
          </section>
        </main>
      </div>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full glass border-t border-outline-variant/10 flex justify-around py-3 px-4 safe-area-bottom">
        <MobileNavItem icon={<Home size={20} />} label="Home" active />
        <MobileNavItem icon={<FileText size={20} />} label="Notes" />
        <MobileNavItem icon={<CheckSquare size={20} />} label="Tasks" />
        <MobileNavItem icon={<Calendar size={20} />} label="Schedule" />
      </nav>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <a 
      href="#" 
      className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
        active 
          ? 'bg-white text-primary ambient-shadow font-semibold' 
          : 'text-secondary hover:text-on-surface hover:translate-x-1'
      }`}
    >
      {icon}
      <span className="text-sm">{label}</span>
    </a>
  );
}

function MobileNavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <a href="#" className={`flex flex-col items-center gap-1 ${active ? 'text-primary' : 'text-secondary'}`}>
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </a>
  );
}

function QuickAccessCard({ icon, title, description, actionLabel, bgColor }: { 
  icon: React.ReactNode, 
  title: string, 
  description: string, 
  actionLabel: string,
  bgColor: string
}) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-surface-container-lowest p-8 rounded-2xl ambient-shadow border border-outline-variant/5 group cursor-pointer"
    >
      <div className={`w-14 h-14 ${bgColor} rounded-xl flex items-center justify-center mb-6`}>
        {icon}
      </div>
      <h3 className="text-xl font-headline font-bold mb-2 group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-secondary text-sm leading-relaxed mb-8">{description}</p>
      <div className="flex items-center gap-2 text-primary font-bold text-sm">
        {actionLabel}
        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
      </div>
    </motion.div>
  );
}

function FocusItem({ label, title, detail, color }: { label: string, title: string, detail: string, color: string }) {
  return (
    <div className="flex gap-5 items-start">
      <div className={`w-1.5 h-16 ${color} rounded-full shrink-0`} />
      <div>
        <p className="text-secondary text-[10px] font-bold uppercase tracking-widest mb-1">{label}</p>
        <h4 className="text-lg font-headline font-bold mb-1">{title}</h4>
        <p className="text-on-surface/70 text-sm">{detail}</p>
      </div>
    </div>
  );
}
