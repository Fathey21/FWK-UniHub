/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Student, LectureSummary } from './types';
import LoginPortal from './components/LoginPortal';
import SummarizerPanel from './components/SummarizerPanel';
import ExamSolverPanel from './components/ExamSolverPanel';
import QuestionsPanel from './components/QuestionsPanel';
import CommitteeLocator from './components/CommitteeLocator';
import NotificationsTracker from './components/NotificationsTracker';
import InstructionsPanel from './components/InstructionsPanel';
import AboutPanel from './components/AboutPanel';
import HelpFeedbackPanel from './components/HelpFeedbackPanel';
import StudentDashboard from './components/StudentDashboard';
import FacultyDashboard from './components/FacultyDashboard';

import { 
  GraduationCap, LogOut, FileText, HelpCircle, 
  MapPin, Bell, User, Sparkles, BookCheck, ShieldCheck,
  BookOpen, Info, LifeBuoy, BarChart2, Briefcase, Globe
} from 'lucide-react';
import { motion } from 'motion/react';
import { TRANSLATIONS } from './data/translations';

type TabType = 'faculty' | 'dashboard' | 'summarizer' | 'solver' | 'quizzes' | 'locator' | 'alerts' | 'instructions' | 'about' | 'help';

export default function App() {
  const [student, setStudent] = useState<Student | null>(null);
  const [committeeData, setCommitteeData] = useState<any | null>(null);
  const [currentSummary, setCurrentSummary] = useState<LectureSummary | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [lang, setLang] = useState<'ar' | 'en'>(() => {
    const saved = localStorage.getItem('EDUMIND_LANG');
    return (saved === 'en' || saved === 'ar') ? saved : 'ar';
  });
  const [isInitializing, setIsInitializing] = useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitializing(false);
    }, 2800); // 2.8s magnificent loading feel
    return () => clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => {
    const newLang = lang === 'ar' ? 'en' : 'ar';
    setLang(newLang);
    localStorage.setItem('EDUMIND_LANG', newLang);
  };

  const handleLoginSuccess = (studentInfo: Student, data: any) => {
    setStudent(studentInfo);
    setCommitteeData(data);
    if (studentInfo.role === 'doctor' || studentInfo.role === 'teaching_assistant') {
      setActiveTab('faculty');
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('EDUMIND_REMEMBERED_LOGIN');
    setStudent(null);
    setCommitteeData(null);
    setCurrentSummary(null);
    setActiveTab('dashboard');
  };

  const handleSummaryGenerated = (summary: LectureSummary) => {
    setCurrentSummary(summary);
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-[#070709] flex flex-col items-center justify-center p-6 text-slate-200 relative overflow-hidden" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {/* Ambient atmospheric glowing backdrops */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />
        
        {/* Main Content Box */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-lg text-center space-y-8 z-10"
        >
          {/* Glowing Premium Interactive Brand Logo */}
          <div className="relative flex justify-center">
            {/* Spinning decorative orbit rings */}
            <div className="absolute w-28 h-28 rounded-full border border-dashed border-blue-500/15 animate-spin-slow mt-[-8px]" />
            <div className="absolute w-36 h-36 rounded-full border border-dashed border-indigo-500/10 animate-spin-reverse mt-[-22px]" />
            
            {/* Centered Logo Card */}
            <motion.div 
              animate={{ 
                scale: [1, 1.05, 1],
                boxShadow: ["0 0 15px rgba(59,130,246,0.3)", "0 0 35px rgba(59,130,246,0.5)", "0 0 15px rgba(59,130,246,0.3)"]
              }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center border border-blue-400/30 relative"
            >
              <Sparkles className="h-10 w-10 text-white animate-pulse" />
              {/* Corner tech lines */}
              <div className="absolute top-1 left-1 w-2 h-2 border-t-2 border-l-2 border-white/40 rounded-tl" />
              <div className="absolute bottom-1 right-1 w-2 h-2 border-b-2 border-r-2 border-white/40 rounded-br" />
            </motion.div>
          </div>

          {/* Core Brand Titles */}
          <div className="space-y-3">
            <motion.h1 
              initial={{ letterSpacing: "0.05em", opacity: 0 }}
              animate={{ letterSpacing: "0.15em", opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl font-black text-white tracking-widest font-mono"
            >
              FWK <span className="text-blue-500">UNIHUB</span>
            </motion.h1>
            
            <p className="text-xs font-bold text-blue-400 font-mono tracking-wider">
              {lang === 'ar' ? 'النظام الذكي المتكامل للتعليم العالي' : 'The Smart Ecosystem for Higher Education'}
            </p>
            
            <div className="h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent my-4" />

            <p className="text-slate-400 text-xs md:text-sm max-w-sm mx-auto leading-relaxed">
              {lang === 'ar' 
                ? 'المنصة المركزية الموحدة لتلخيص المحاضرات، حل وحماية الامتحانات، والخرائط الأكاديمية التفاعلية للجامعات المصرية والعربية.' 
                : 'Central unified hub for interactive summaries, exam generation, secure student seating, and college maps.'
              }
            </p>
          </div>

          {/* Premium Loading Progress Segment */}
          <div className="space-y-3 max-w-xs mx-auto pt-2">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-blue-500">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
                {lang === 'ar' ? 'جاري الاتصال الآمن...' : 'Securing link...'}
              </span>
              <span>100%</span>
            </div>
            
            {/* Animated Loading Bar */}
            <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800/80 p-0.5">
              <motion.div 
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.1, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 rounded-full"
              />
            </div>
            
            <div className="text-[9px] font-mono text-slate-500 text-center uppercase tracking-widest animate-pulse">
              {lang === 'ar' 
                ? 'تم رصد وتفعيل درع الحصانة الأكاديمية بنجاح' 
                : 'Secure Academic Shield Engaged'
              }
            </div>
          </div>

          {/* Founder Credits Signature Card */}
          <div className="pt-4 max-w-xs mx-auto">
            <div className="bg-[#0e0e11] border border-slate-900 rounded-xl p-3 shadow-inner">
              <p className="text-[10px] text-slate-400 leading-normal">
                {lang === 'ar' ? (
                  <>تحت الإشراف والتطوير التقني للمؤسس المعتمَد:<br /><span className="text-emerald-400 font-extrabold text-xs">المهندس فتحي الكيلاني</span></>
                ) : (
                  <>Under the guidance & development of lead founder:<br /><span className="text-emerald-400 font-extrabold text-xs">Eng. Fathy Al-Keilani</span></>
                )}
              </p>
            </div>
          </div>

        </motion.div>

        {/* Global branding footprint */}
        <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-[9px] font-mono text-slate-600 max-w-lg mx-auto z-10">
          <span>FWK UNIHUB © 2026</span>
          <span className="text-blue-500/60 font-semibold">{lang === 'ar' ? 'بوابة التحميل الذكي' : 'Smart Boot System'}</span>
        </div>
      </div>
    );
  }

  if (!student) {
    return <LoginPortal onLoginSuccess={handleLoginSuccess} lang={lang} toggleLang={toggleLang} />;
  }

  const isFaculty = student.role === 'doctor' || student.role === 'teaching_assistant';

  return (
    <div id="app_root_wrapper" className="min-h-screen bg-[#0A0A0B] text-slate-200 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Top Professional Academic Header */}
      <header id="academic_top_header" className={`h-16 border-b border-slate-800 bg-[#111114] sticky top-0 z-40 px-4 md:px-8 flex items-center justify-between gap-4 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
        
        {/* Student actions, language switcher, and logout */}
        <div className={`flex items-center gap-3 order-2 md:order-1 w-full md:w-auto justify-between md:justify-start ${lang === 'en' ? 'flex-row-reverse' : ''}`}>
          
          <div className="flex items-center gap-2">
            <button
              id="language_switcher_btn"
              onClick={toggleLang}
              className="flex items-center gap-1.5 py-1.5 px-3 bg-blue-500/10 text-blue-400 font-bold text-xs rounded-xl border border-blue-500/25 hover:bg-blue-500/20 transition cursor-pointer shrink-0"
              title={lang === 'ar' ? 'Switch to English' : 'التحويل للغة العربية'}
            >
              <Globe className="h-3.5 w-3.5 animate-spin-slow" />
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            <button
              id="user_logout_btn"
              onClick={handleLogout}
              className="flex items-center gap-1.5 py-1.5 px-3.5 bg-[#14141A] hover:bg-red-500/10 hover:text-red-400 text-slate-400 font-bold text-xs rounded-xl border border-slate-800 transition cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{TRANSLATIONS[lang].logout}</span>
            </button>
          </div>
          
          <div className={`flex items-center gap-2 ${lang === 'en' ? 'flex-row-reverse' : ''}`}>
            <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
              <div className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">ID: {student.academicId}</div>
              <span className="text-xs text-slate-400 font-bold font-sans">
                {lang === 'ar' ? `الكلية: ${student.college.split(' - ')[0]}` : `College: ${student.college.split(' - ')[0]}`}
              </span>
            </div>
            <div className="w-8 h-8 rounded-full border border-blue-500/30 p-0.5">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-xxs text-white">
                {student.name.charAt(0)}
              </div>
            </div>
          </div>
        </div>

        {/* Brand Name */}
        <div className={`flex items-center gap-3 order-1 md:order-2 w-full md:w-auto justify-end ${lang === 'en' ? 'flex-row-reverse' : ''}`}>
          <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
            <h1 className={`text-md md:text-lg font-bold tracking-tight text-white leading-normal flex items-center gap-2 ${lang === 'ar' ? 'justify-end' : 'justify-start flex-row-reverse'}`}>
              <span className="text-[10px] font-bold text-blue-500 font-mono bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/20">FWK UNIHUB</span>
              <span>{TRANSLATIONS[lang].appName}</span>
            </h1>
            <p className="text-[10px] text-slate-400 mt-0.5">
              {isFaculty ? (
                lang === 'ar' ? (
                  <>مرحباً بك مجدداً، المحاضر المعتمد: <span className="text-emerald-400 font-bold">{student.name}</span></>
                ) : (
                  <>Welcome back, certified instructor: <span className="text-emerald-400 font-bold">{student.name}</span></>
                )
              ) : (
                lang === 'ar' ? (
                  <>مرحباً بك مجدداً، الطالب المعد للتوجيه: <span className="text-blue-400 font-bold">{student.name}</span></>
                ) : (
                  <>Welcome back, student: <span className="text-blue-400 font-bold">{student.name}</span></>
                )
              )}
            </p>
          </div>
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(37,99,235,0.4)] shrink-0 animate-pulse">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
        </div>

      </header>

      {/* Main Responsive Layout Wrapper */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-8 space-y-8">
        
        {/* Navigation Tabs Bar */}
        <div id="navigation_tabs_toolbar" className={`flex items-center border-b border-slate-850 pb-1 w-full overflow-x-auto gap-2 ${lang === 'ar' ? 'justify-end' : 'justify-start'}`}>
          
          <button
            type="button"
            onClick={() => setActiveTab('help')}
            className={`py-3 px-5 font-bold text-xs transition-all border-b-2 flex items-center justify-end gap-2 shrink-0 cursor-pointer ${
              activeTab === 'help'
                ? 'border-blue-500 text-blue-400 bg-blue-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>{TRANSLATIONS[lang].help}</span>
            <LifeBuoy className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('about')}
            className={`py-3 px-5 font-bold text-xs transition-all border-b-2 flex items-center justify-end gap-2 shrink-0 cursor-pointer ${
              activeTab === 'about'
                ? 'border-blue-500 text-blue-400 bg-blue-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>{TRANSLATIONS[lang].about}</span>
            <Info className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('instructions')}
            className={`py-3 px-5 font-bold text-xs transition-all border-b-2 flex items-center justify-end gap-2 shrink-0 cursor-pointer ${
              activeTab === 'instructions'
                ? 'border-blue-500 text-blue-400 bg-blue-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>{TRANSLATIONS[lang].instructions}</span>
            <BookOpen className="h-4 w-4" />
          </button>

          {/* Student-only tabs */}
          {!isFaculty && (
            <>
              <button
                type="button"
                onClick={() => setActiveTab('alerts')}
                className={`py-3 px-5 font-bold text-xs transition-all border-b-2 flex items-center justify-end gap-2 shrink-0 cursor-pointer ${
                  activeTab === 'alerts'
                    ? 'border-blue-500 text-blue-400 bg-blue-500/5'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>{TRANSLATIONS[lang].alerts}</span>
                <Bell className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('locator')}
                className={`py-3 px-5 font-bold text-xs transition-all border-b-2 flex items-center justify-end gap-2 shrink-0 cursor-pointer ${
                  activeTab === 'locator'
                    ? 'border-blue-500 text-blue-400 bg-blue-500/5'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>{TRANSLATIONS[lang].locator}</span>
                <MapPin className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('quizzes')}
                className={`py-3 px-5 font-bold text-xs transition-all border-b-2 flex items-center justify-end gap-2 shrink-0 cursor-pointer ${
                  activeTab === 'quizzes'
                    ? 'border-blue-500 text-blue-400 bg-blue-500/5'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>{TRANSLATIONS[lang].quizzes}</span>
                <HelpCircle className="h-4 w-4" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setActiveTab('solver')}
            className={`py-3 px-5 font-bold text-xs transition-all border-b-2 flex items-center justify-end gap-2 shrink-0 cursor-pointer ${
              activeTab === 'solver'
                ? 'border-blue-500 text-blue-400 bg-blue-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-300'
            }`}
          >
            <span>{TRANSLATIONS[lang].solver}</span>
            <BookCheck className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('summarizer')}
            className={`py-3 px-5 font-bold text-xs transition-all border-b-2 flex items-center justify-end gap-2 shrink-0 cursor-pointer ${
              activeTab === 'summarizer'
                ? 'border-blue-500 text-blue-400 bg-blue-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-300'
            }`}
          >
            <span>{TRANSLATIONS[lang].summarizer}</span>
            <FileText className="h-4 w-4" />
          </button>

          {isFaculty ? (
            <button
              type="button"
              onClick={() => setActiveTab('faculty')}
              className={`py-3 px-5 font-bold text-xs transition-all border-b-2 flex items-center justify-end gap-2 shrink-0 cursor-pointer ${
                activeTab === 'faculty'
                  ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
                  : 'border-transparent text-slate-400 hover:text-slate-300'
              }`}
            >
              <span>{lang === 'ar' ? 'بوابة أعضاء هيئة التدريس' : 'Faculty Member Portal'}</span>
              <Briefcase className="h-4 w-4 text-emerald-400" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setActiveTab('dashboard')}
              className={`py-3 px-5 font-bold text-xs transition-all border-b-2 flex items-center justify-end gap-2 shrink-0 cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'border-blue-500 text-blue-400 bg-blue-500/5'
                  : 'border-transparent text-slate-400 hover:text-slate-300'
              }`}
            >
              <span>{TRANSLATIONS[lang].dashboard}</span>
              <BarChart2 className="h-4 w-4" />
            </button>
          )}

        </div>

        {/* Tab Render View area with transition */}
        <div id="tab_render_outer_pane" className="min-h-[480px]">
          {activeTab === 'dashboard' && !isFaculty && (
            <StudentDashboard 
              college={student.college}
              student={student}
            />
          )}

          {activeTab === 'faculty' && isFaculty && (
            <FacultyDashboard 
              faculty={student}
            />
          )}

          {activeTab === 'summarizer' && (
            <SummarizerPanel 
              college={student.college} 
              onSummaryGenerated={handleSummaryGenerated}
              currentSummary={currentSummary}
              setCurrentSummary={setCurrentSummary}
            />
          )}

          {activeTab === 'solver' && (
            <ExamSolverPanel 
              college={student.college}
            />
          )}

          {activeTab === 'quizzes' && !isFaculty && (
            <QuestionsPanel 
              currentSummary={currentSummary} 
              college={student.college}
              student={student}
            />
          )}

          {activeTab === 'locator' && !isFaculty && (
            <CommitteeLocator 
              committeeData={committeeData} 
              studentName={student.name}
            />
          )}

          {activeTab === 'alerts' && !isFaculty && (
            <NotificationsTracker 
              college={student.college}
            />
          )}

          {activeTab === 'instructions' && (
            <InstructionsPanel />
          )}

          {activeTab === 'about' && (
            <AboutPanel />
          )}

          {activeTab === 'help' && (
            <HelpFeedbackPanel />
          )}
        </div>

      </main>

      {/* Corporate Branded Slate Footer */}
      <footer id="app_desk_footer" className="bg-[#111114] border-t border-slate-800 text-slate-500 py-6 text-center text-xs font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left text-[10px] mb-2 md:mb-0">
            Powered by Google AI Studio & Gemini 3.5 Flash
          </div>
          <div className="text-center font-sans tracking-wide">
            {lang === 'ar' 
              ? "منصة مساعد المحاضرات والخرائط الجامعية الذكية المتكاملة لجميع الكليات © 2026"
              : "Integrated Smart Lecture Assistant & College Map Platform for All Institutions © 2026"
            }
          </div>
        </div>
      </footer>

    </div>
  );
}
