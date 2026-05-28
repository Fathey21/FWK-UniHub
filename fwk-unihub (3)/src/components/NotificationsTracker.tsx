/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AlertNotification } from '../types';
import { 
  Bell, Calendar, Plus, Clock, Trash2, 
  Check, Play, AlertCircle, Volume2, Sparkles, BookOpen, AlertTriangle, ShieldCheck
} from 'lucide-react';
import { getExamsForCollege, DynamicExamItem } from '../data/examSchedulesData';

interface NotificationsTrackerProps {
  college: string;
}

export default function NotificationsTracker({ college }: NotificationsTrackerProps) {
  // Determine current semester automatically based on current month
  // Month is 0-indexed. Sept (8) to Feb (1) -> Term 1, March (2) to August (7) -> Term 2
  const getAutoTerm = (): 1 | 2 => {
    const currentMonth = new Date().getMonth();
    if (currentMonth >= 8 || currentMonth <= 1) {
      return 1;
    }
    return 2;
  };

  const autoSemester = getAutoTerm();
  const [selectedTerm, setSelectedTerm] = useState<1 | 2>(autoSemester);
  const [activeTabType, setActiveTabType] = useState<'all' | 'midterm' | 'final'>('all');

  // Load dynamically calculated exam schedules for user's college
  const collegeExams = getExamsForCollege(college || 'كلية الحاسبات والمعلومات');

  // User notifications & alarms
  const [alerts, setAlerts] = useState<AlertNotification[]>([
    {
      id: 'alert_1',
      title: 'مراجعة الميدترم والتكليف المعملي الأول مع المعيدين',
      dateTime: '2026-05-24T18:00:00.000Z', 
      subject: 'هياكل البيانات والترابط البرمجي',
      type: 'quiz',
      alertTimeOffsetMin: 30,
      isNotified: false
    },
    {
      id: 'alert_2',
      title: 'امتحان الفاينل النهائي التحريري للدفعة',
      dateTime: '2026-05-30T09:00:00.000Z',
      subject: 'نظم قواعد البيانات وهندسة المعلومات',
      type: 'exam',
      alertTimeOffsetMin: 15,
      isNotified: false
    }
  ]);

  // Alert Creation Form
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');
  const [newType, setNewType] = useState<'quiz' | 'exam' | 'submission'>('exam');
  
  // Real-time ticking system alarm
  const [activeNotification, setActiveNotification] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [successToast, setSuccessToast] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);

      // Check for triggered alarms
      alerts.forEach((alert) => {
        if (!alert.isNotified) {
          const alertTime = new Date(alert.dateTime);
          const diffMs = alertTime.getTime() - now.getTime();
          
          // Trigger if time is up, or within a minute threshold
          if (diffMs <= 0 && diffMs > -3600000) { 
            triggerUiNotification(alert);
          }
        }
      });

    }, 1000);

    return () => clearInterval(timer);
  }, [alerts]);

  const triggerUiNotification = (alert: AlertNotification) => {
    setActiveNotification(alert.title);
    
    // Mark as notified in state
    setAlerts((prevAlerts) =>
      prevAlerts.map((a) =>
        a.id === alert.id ? { ...a, isNotified: true } : a
      )
    );
  };

  const handleAddAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDate || !newTime) {
      alert('الرجاء تعبئة بيانات التنبيه بالكامل');
      return;
    }

    const isoDateTimeString = `${newDate}T${newTime}:00.000Z`;

    const freshAlert: AlertNotification = {
      id: `alert_${Date.now()}`,
      title: newTitle,
      subject: newSubject || 'المادة العامة',
      dateTime: isoDateTimeString,
      type: newType,
      alertTimeOffsetMin: 30,
      isNotified: false
    };

    setAlerts([freshAlert, ...alerts]);
    showBriefSuccess('تمت إضافة التنبيه يدويًا وتفعيله بنجاح! 🔔');
    
    // Reset Form
    setNewTitle('');
    setNewSubject('');
    setNewDate('');
    setNewTime('');
  };

  // Bulk activate pre-scheduled dynamic notifications
  const handleBulkActivateReminders = (exam: DynamicExamItem) => {
    const examDateObj = new Date(exam.date + 'T' + (exam.type === 'midterm' ? '10:00:00' : '09:00:00'));
    
    // Generate 3 logical reminders:
    // 1. One day before
    const dateOneDayBefore = new Date(examDateObj.getTime() - 24 * 60 * 60 * 1000);
    // 2. Two hours before
    const dateTwoHoursBefore = new Date(examDateObj.getTime() - 2 * 60 * 60 * 1000);
    // 3. Thirty minutes before
    const dateThirtyMinsBefore = new Date(examDateObj.getTime() - 30 * 60 * 1000);

    const reminder1: AlertNotification = {
      id: `${exam.id}_r1`,
      title: `مراجعة مسبقة لسباق الامتحان: ${exam.subject}`,
      subject: exam.subject,
      dateTime: dateOneDayBefore.toISOString(),
      type: 'quiz',
      alertTimeOffsetMin: 1440,
      isNotified: false
    };

    const reminder2: AlertNotification = {
      id: `${exam.id}_r2`,
      title: `التوجه الميداني الفوري قبل لجنة: ${exam.subject}`,
      subject: exam.subject,
      dateTime: dateTwoHoursBefore.toISOString(),
      type: 'exam',
      alertTimeOffsetMin: 120,
      isNotified: false
    };

    const reminder3: AlertNotification = {
      id: `${exam.id}_r3`,
      title: `الاستقرار وتأكيد رقم المقعد وموقع اللجنة لـ ${exam.subject}`,
      subject: exam.subject,
      dateTime: dateThirtyMinsBefore.toISOString(),
      type: 'exam',
      alertTimeOffsetMin: 30,
      isNotified: false
    };

    // Filter out existing ones with same ids to avoid duplicates
    const filteredAlerts = alerts.filter(a => !a.id.startsWith(exam.id));
    setAlerts([reminder3, reminder2, reminder1, ...filteredAlerts]);
    showBriefSuccess(`تم تفعيل تذكيرات 3 مستويات لـ [${exam.subject}] تلقائياً! 🔔`);
  };

  const showBriefSuccess = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => {
      setSuccessToast(null);
    }, 4000);
  };

  const handleDeleteAlert = (id: string) => {
    setAlerts(alerts.filter((a) => a.id !== id));
  };

  // Helper calculation for live ticking days/hours countdown
  const getCountdownString = (isoString: string) => {
    const target = new Date(isoString).getTime();
    const now = currentTime.getTime();
    const diff = target - now;

    if (diff <= 0) {
      if (diff > -10800000) { // Keep as active for 3 hours
        return 'اللجنة منعقدة حالياً (امتحان نشط)';
      }
      return 'تجاوز موعد الامتحان';
    }

    const secs = Math.floor(diff / 1000) % 60;
    const mins = Math.floor(diff / (1000 * 60)) % 60;
    const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    let arString = '';
    if (days > 0) arString += `${days} يوم و `;
    if (hours > 0) arString += `${hours} ساعة و `;
    arString += `${mins} دقيقة و ${secs} ثانية`;
    return arString;
  };

  // Filtering dynamic schedules logic
  const filteredSchedules = collegeExams.filter(exam => {
    const matchesTerm = exam.term === selectedTerm;
    const matchesType = activeTabType === 'all' || exam.type === activeTabType;
    return matchesTerm && matchesType;
  });

  return (
    <div id="notifications_tracker_wrapper" className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans text-right">
      
      {/* Real-time system notifications popup bar */}
      {activeNotification && (
        <div id="countdown_toast_alert" className="col-span-12 bg-gradient-to-r from-rose-600 via-amber-600 to-rose-600 border border-amber-500 text-white p-5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl text-right animate-pulse">
          <div className="flex items-center gap-3.5 justify-end">
            <div className="p-2.5 bg-white/20 text-white rounded-full">
              <Volume2 className="h-5.5 w-5.5 animate-bounce" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-extrabold leading-none">إشعار ذكي فوري: حان موعد الامتحان الأكاديمي!</h4>
              <p className="text-xs text-slate-100">{activeNotification} - يرجى مراجعة الخريطة والمقعد والتوجه للجنة فوراً.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveNotification(null)}
            className="text-white bg-black/35 hover:bg-black/50 py-2 px-5 rounded-xl text-xs font-bold cursor-pointer transition"
          >
            تأكيد الاستلام والبدء بنجاح
          </button>
        </div>
      )}

      {/* Floating Success Notification Toast */}
      {successToast && (
        <div className="col-span-12 bg-[#0D1B1E] border border-emerald-500/30 text-emerald-400 p-4 rounded-xl flex items-center justify-between gap-3 text-xs font-semibold animate-fade-in">
          <span>{successToast}</span>
          <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0" />
        </div>
      )}

      {/* College Auto Term Display Status */}
      <div className="col-span-12 bg-[#101014] p-5 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-right space-y-1">
          <div className="flex items-center gap-2 justify-end">
            <span className="text-[10px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full font-bold">
              تحديث تلقائي للفصل الدراسي
            </span>
            <span className="text-xs text-slate-400 font-mono">توقيت مايو 2026</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            تم استشعار التاريخ الأكاديمي الحالي وتفعيل <span className="text-blue-400 font-bold">الفصل الدراسي الثاني</span> تلقائياً. تتجدد جداول امتحانات معيدي الكلية وقاعات الفاينل الذاتية حسب المواسم الزمنية.
          </p>
        </div>
        
        {/* Toggle option for previewing Terms */}
        <div className="flex items-center gap-2 bg-[#09090C] p-1.5 rounded-2xl border border-slate-800">
          <button
            type="button"
            onClick={() => setSelectedTerm(1)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedTerm === 1
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            الفصل الأول (الترم 1)
          </button>
          <button
            type="button"
            onClick={() => setSelectedTerm(2)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedTerm === 2
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            الفصل الثاني (الترم 2 - نشط)
          </button>
        </div>
      </div>

      {/* Dynamic Exam Calendars (الميدترم والفاينل للكلية) */}
      <div id="dynamic_schedules_pane" className="col-span-12 lg:col-span-7 space-y-6">
        
        <div className="bg-[#14141A] p-6 rounded-3xl border border-slate-800 space-y-5 shadow-lg text-right">
          
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between border-b border-slate-850 pb-4 gap-4">
            
            {/* Exam types filter tabs */}
            <div className="flex items-center gap-1.5 bg-[#0D0D10] p-1 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setActiveTabType('all')}
                className={`px-3 py-1.5 rounded-lg text-xxs font-bold transition ${
                  activeTabType === 'all' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                تبويب الكل
              </button>
              <button
                type="button"
                onClick={() => setActiveTabType('midterm')}
                className={`px-3 py-1.5 rounded-lg text-xxs font-bold transition ${
                  activeTabType === 'midterm' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/15' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                الميدترم والمعيد
              </button>
              <button
                type="button"
                onClick={() => setActiveTabType('final')}
                className={`px-3 py-1.5 rounded-lg text-xxs font-bold transition ${
                  activeTabType === 'final' ? 'bg-blue-500/10 text-blue-450 border border-blue-500/15' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                الامتحانات النهائية (الفاينل)
              </button>
            </div>

            <div className="flex items-center gap-2.5 justify-end">
              <div className="text-right">
                <h3 className="font-extrabold text-white text-base leading-none">جدول امتحانات {college}</h3>
                <span className="text-xxs text-slate-500 mt-1 block">توليد وعرض فوري متزامن مع فرقة الطالب</span>
              </div>
              <div className="w-10 h-10 bg-blue-600/10 text-blue-400 border border-blue-500/20 rounded-xl flex items-center justify-center">
                <BookOpen className="h-5 w-5" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {filteredSchedules.length > 0 ? (
              filteredSchedules.map((exam) => {
                const isMidterm = exam.type === 'midterm';
                
                return (
                  <div 
                    key={exam.id} 
                    className={`p-4.5 rounded-2xl border transition duration-300 relative group ${
                      isMidterm 
                        ? 'bg-[#181510] border-amber-600/15 hover:border-amber-500/30' 
                        : 'bg-[#10141A] border-blue-600/15 hover:border-blue-500/30'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      
                      {/* Interactive triggering column */}
                      <div className="flex flex-col items-stretch gap-1.5 w-full sm:w-auto">
                        <button
                          type="button"
                          onClick={() => handleBulkActivateReminders(exam)}
                          className={`py-2 px-3 rounded-lg text-xxs font-extrabold transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
                            isMidterm 
                              ? 'bg-amber-600 hover:bg-amber-500 text-black font-semibold' 
                              : 'bg-blue-600 hover:bg-blue-500 text-white'
                          }`}
                        >
                          <Bell className="h-3.5 w-3.5 shrink-0" />
                          <span>تفعيل تذكير مسبق تلقائي 🔔</span>
                        </button>
                        <span className="text-[9px] text-slate-500 text-center font-semibold text-right">
                          تنبيهات قبلها بـ (24س، 2س، 30د)
                        </span>
                      </div>

                      {/* Course Schedule details */}
                      <div className="space-y-2 text-right flex-1">
                        <div className="flex items-center gap-2 justify-end flex-wrap">
                          <span className="font-extrabold text-[#F1F5F9] text-xs sm:text-sm">{exam.subject}</span>
                          <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold ${
                            isMidterm 
                              ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20' 
                              : 'bg-blue-400/10 text-blue-450 border border-blue-400/20'
                          }`}>
                            {isMidterm ? 'الميدترم وأعمال السنة' : 'الامتحان النهائي (الفاينل)'}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center justify-end gap-3.5 font-mono text-[10.5px] text-slate-400">
                          <div className="flex items-center gap-1 font-bold">
                            <span className="text-white">{exam.hall}</span>
                            <span className="text-slate-500">منصة اللجنة:</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span>{exam.time}</span>
                            <Clock className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                          </div>
                          <div className="flex items-center gap-1">
                            <span>{exam.date}</span>
                            <Calendar className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-3 text-[10px] text-slate-500">
                          <span>الدرجة الكلية: <strong className="text-slate-300">{exam.totalMarks} درجة</strong></span>
                          <span>•</span>
                          <span>المدة الزمنية للجنة: <strong className="text-slate-300">{exam.durationHours} ساعة</strong></span>
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-10 border border-dashed border-slate-805 rounded-2xl text-xs text-slate-500 bg-[#0d0d10]/30">
                لا توجد امتحانات معيد أو لجان فاينل مطابقة للفلتر المحدد في هذا الترم الأكاديمي.
              </div>
            )}
          </div>

        </div>

        {/* AI Dynamic Advisor Notice */}
        <div className="bg-gradient-to-br from-[#101920] to-[#12141C] p-5 rounded-3xl border border-slate-800 space-y-3 text-right">
          <div className="flex items-center gap-2 justify-end">
            <h4 className="font-bold text-white text-xs">إشعار إرشادات الاستعداد للجان</h4>
            <Sparkles className="h-4.5 w-4.5 text-blue-400" />
          </div>
          <p className="text-slate-400 text-xxs leading-relaxed font-sans">
            تأكد من تفعيل التذكيرات الذاتية قبل اللجان للوصول المبكر إلى مقعدك بالكلية. يمنحك التنبيه المبكر متسعاً من الوقت لمراجعة المخلصات الأكاديمية وصياغة الإمكانيات الهندسية لكل مادة دراسية.
          </p>
        </div>

      </div>

      {/* Alarms and Custom Reminders Creation Panel */}
      <div id="alerts_center_pane" className="col-span-12 lg:col-span-5 space-y-6">
        
        {/* active countdown list */}
        <div className="bg-[#14141A] p-6 rounded-3xl border border-slate-800 space-y-4 text-right shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-850 pb-3">
            <span className="text-[10px] font-mono font-bold text-blue-400 bg-blue-500/5 border border-blue-500/10 px-2 py-0.5 rounded-md">
              قائمة تنبيهاتي المبرمجة ({alerts.length})
            </span>
            <h3 className="font-bold text-white text-sm">التنبيهات ومنبه التذكيرات اليومية</h3>
          </div>

          <p className="text-xxs text-slate-400 leading-normal">
            التنبيهات المبرمجة أدناه تقوم بمطابقة الوقت الحقيقي بشكل مستمر لتنبيه الطالب قبل الامتحانات بالدقائق والثواني.
          </p>

          {alerts.length > 0 ? (
            <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
              {alerts.map((alert) => (
                <div key={alert.id} className="bg-[#09090C] border border-slate-850 p-3.5 rounded-xl space-y-2 text-right">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleDeleteAlert(alert.id)}
                      className="text-slate-500 hover:text-red-400 p-1.5 hover:bg-slate-900 rounded-lg transition"
                      title="حذف الإشعار"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <div className="text-right flex-1">
                      <span className="font-bold text-xs text-white block leading-tight">{alert.title}</span>
                      <span className="text-[10px] font-mono text-slate-500 mt-1 block">{alert.subject}</span>
                    </div>
                  </div>

                  {/* countdown display ticker */}
                  <div className="bg-[#101014] p-2 rounded-lg flex items-center justify-between text-[10px]">
                    <span className="text-emerald-400 font-extrabold font-sans">
                      {getCountdownString(alert.dateTime)}
                    </span>
                    <span className="text-slate-500 font-bold flex items-center gap-1">
                      <span>العد العكسي</span>
                      <Clock className="h-3 w-3 text-slate-500" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-slate-500 text-xs border border-dashed border-slate-805 rounded-xl">
              لا توجد تذكيرات نشطة حالياً. قم بتفعيل تذكير من جدول امتحانات الكلية بالمحاذاة يسار الخانة.
            </div>
          )}
        </div>

        {/* manual alert adder */}
        <div className="bg-[#14141A] p-6 rounded-3xl border border-slate-800 space-y-4 shadow-lg text-right">
          <div className="flex items-center gap-2 justify-end mb-1">
            <h4 className="font-bold text-white text-sm">أضف تذكير أو مناسبة شخصية</h4>
            <div className="w-7 h-7 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-lg flex items-center justify-center">
              <Plus className="h-4 w-4" />
            </div>
          </div>

          <form onSubmit={handleAddAlert} className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-xxs text-slate-400 font-bold block">العنوان أو المناسبة</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="مثال: مراجعة هندسة برمجيات"
                className="w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-right"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xxs text-slate-400 font-bold block">المادة الدراسية</label>
              <input
                type="text"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                placeholder="مثال: نظم المعلومات الجغرافية"
                className="w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-right"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xxs text-slate-400 font-bold block">التاريخ</label>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 text-right"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xxs text-slate-400 font-bold block">الوقت</label>
                <input
                  type="time"
                  required
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 text-right"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-xl text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Bell className="h-4 w-4" />
              <span>تسجيل وإضافة التنبيه النشط</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
