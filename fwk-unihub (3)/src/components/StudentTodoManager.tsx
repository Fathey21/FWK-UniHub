/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, Circle, Trash2, Plus, Calendar, Clock, 
  AlertCircle, Sparkles, BookOpen, CheckSquare, ListTodo, AlertTriangle, Play
} from 'lucide-react';

interface TodoTask {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  description?: string;
  completed: boolean;
  createdAt: string;
}

export default function StudentTodoManager() {
  const [tasks, setTasks] = useState<TodoTask[]>(() => {
    try {
      const saved = localStorage.getItem('EDUMIND_STUDENT_TODO');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }

    // Default academic assignments for Fathy Al-Keilani
    return [
      {
        id: 'todo_1',
        title: 'تقديم مشروع هياكل البيانات - الجزء العملي الثاني',
        subject: 'هياكل البيانات والترابط البرمجي',
        dueDate: '2026-05-28',
        priority: 'high',
        description: 'تسليم ملف الـ PDF وشفرة المصدر على قرص مضغوط والـ GitHub',
        completed: false,
        createdAt: new Date().toISOString()
      },
      {
        id: 'todo_2',
        title: 'حل أسئلة الشيت الثالث لقواعد البيانات وتسليمه للمعيد',
        subject: 'نظم قواعد البيانات ولغات الاستعلام',
        dueDate: '2026-05-26',
        priority: 'medium',
        description: 'شيت الاستعلامات المعقدة وجمل الـ Outer Join ومخطط القشرة',
        completed: true,
        createdAt: new Date().toISOString()
      },
      {
        id: 'todo_3',
        title: 'التحضير لاختبار الكويز المفاجئ بمحاضرة الأمن السيبراني',
        subject: 'أمن الشبكات والمعلومات التخصصي',
        dueDate: '2026-05-25',
        priority: 'high',
        description: 'مراجعة أول 4 محاضرات من كتاب الكلية ومحاضرات البوربوينت المرفوعة',
        completed: false,
        createdAt: new Date().toISOString()
      },
      {
        id: 'todo_4',
        title: 'كتابة تقرير زيارة معهد تكنولوجيا المعلومات ITI',
        subject: 'مناهج البحث الأكاديمي وصياغة التقارير',
        dueDate: '2026-06-02',
        priority: 'low',
        description: 'تقرير لا يقل عن صفحتين باللغة العربية مع توقيع منسق التدريب',
        completed: false,
        createdAt: new Date().toISOString()
      }
    ];
  });

  const [todoTitle, setTodoTitle] = useState('');
  const [todoSubject, setTodoSubject] = useState('');
  const [todoDate, setTodoDate] = useState('');
  const [todoPriority, setTodoPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [todoDesc, setTodoDesc] = useState('');
  
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed'>('all');
  const [filterPriority, setFilterPriority] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('EDUMIND_STUDENT_TODO', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!todoTitle.trim()) {
      alert('الرجاء إدخال عنوان المهمة أو التكليف');
      return;
    }

    const newTask: TodoTask = {
      id: `task_${Date.now()}`,
      title: todoTitle,
      subject: todoSubject ? todoSubject : 'مادة عامة / شؤون طلاب',
      dueDate: todoDate || new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // 2 days from now default
      priority: todoPriority,
      description: todoDesc,
      completed: false,
      createdAt: new Date().toISOString()
    };

    setTasks([newTask, ...tasks]);
    setTodoTitle('');
    setTodoSubject('');
    setTodoDate('');
    setTodoDesc('');
    setTodoPriority('medium');
  };

  const handleToggleComplete = (id: string) => {
    setTasks(
      tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Stats calculation
  const totalTasksCount = tasks.length;
  const completedTasksCount = tasks.filter(t => t.completed).length;
  const pendingTasksCount = totalTasksCount - completedTasksCount;
  const completionRate = totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    const matchesStatus = 
      filterStatus === 'all' || 
      (filterStatus === 'completed' && task.completed) || 
      (filterStatus === 'pending' && !task.completed);

    const matchesPriority = 
      filterPriority === 'all' || 
      task.priority === filterPriority;

    return matchesStatus && matchesPriority;
  });

  const getPriorityColor = (priority: 'high' | 'medium' | 'low') => {
    switch(priority) {
      case 'high': return 'bg-rose-500/10 text-rose-450 border-rose-500/20';
      case 'medium': return 'bg-amber-500/10 text-amber-405 border-amber-500/20';
      case 'low': return 'bg-blue-500/10 text-blue-450 border-blue-500/20';
    }
  };

  const getPriorityText = (priority: 'high' | 'medium' | 'low') => {
    switch(priority) {
      case 'high': return 'أولوية قصوى 🔴';
      case 'medium': return 'أولوية متوسطة 🟡';
      case 'low': return 'أولوية عادية 🔵';
    }
  };

  return (
    <div id="todo_manager_wrapper" className="space-y-6 text-right animate-fade-in font-sans" dir="rtl">
      
      {/* Top statistics banners */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Progress Card */}
        <div className="md:col-span-2 bg-[#14141A] p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center">
              <Sparkles className="h-4.5 w-4.5 animate-spin-slow" />
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-500 font-bold">معدل الإنجاز المستهدف</span>
              <h4 className="text-lg font-black text-white">{completionRate}%</h4>
            </div>
          </div>
          
          <div className="mt-4 space-y-2">
            <div className="flex justify-between items-center text-xxs text-slate-400">
              <span>{completedTasksCount} من {totalTasksCount} مكتمل</span>
              <span>شريط تقدم التكليفات</span>
            </div>
            <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
              <div 
                className="bg-gradient-to-r from-blue-600 to-emerald-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>
        </div>

        {/* Pending Card */}
        <div className="bg-[#14141A] p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div className="p-3 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-xl">
            <Clock className="h-5 w-5" />
          </div>
          <div className="text-right">
            <span className="text-[10px] text-slate-500 font-bold">تكليفات قيد الانتظار</span>
            <h4 className="text-xl font-black text-amber-400 mt-1">{pendingTasksCount}</h4>
            <span className="text-[9px] text-slate-500 font-medium">تسليمات ومراجعات قادمة</span>
          </div>
        </div>

        {/* Completed Card */}
        <div className="bg-[#14141A] p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl">
            <CheckSquare className="h-5 w-5" />
          </div>
          <div className="text-right">
            <span className="text-[10px] text-slate-500 font-bold">تكليفات تم تسليمها</span>
            <h4 className="text-xl font-black text-emerald-400 mt-1">{completedTasksCount}</h4>
            <span className="text-[9px] text-slate-500 font-medium">عمل متميز مع المعيدين</span>
          </div>
        </div>

      </div>

      {/* Main Todo Grid Splitter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Add Assignment Form */}
        <div className="lg:col-span-5 bg-[#14141A] p-6 rounded-3xl border border-slate-800 space-y-5">
          <div className="flex items-center gap-2 justify-end border-b border-slate-850 pb-3">
            <div>
              <h3 className="font-extrabold text-white text-base">إضافة تكليف أو تسليم</h3>
              <p className="text-[9px] text-slate-500 mt-0.5">جدولة مهام الكلية والميدترم وأعمال السنة</p>
            </div>
            <div className="w-9 h-9 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-xl flex items-center justify-center">
              <Plus className="h-5 w-5" />
            </div>
          </div>

          <form onSubmit={handleAddTask} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xxs text-slate-400 font-bold block">موضوع أو عنوان التكليف</label>
              <input 
                type="text" 
                required
                value={todoTitle}
                onChange={(e) => setTodoTitle(e.target.value)}
                placeholder="مثال: تسليم مخطط قواعد البيانات ERD"
                className="w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-right font-sans"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xxs text-slate-400 font-bold block">المادة الدراسية للمساق</label>
              <input 
                type="text" 
                value={todoSubject}
                onChange={(e) => setTodoSubject(e.target.value)}
                placeholder="مثال: تحليل وتصميم النظم"
                className="w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-right font-sans"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xxs text-slate-400 font-bold block">تاريخ الاستحقاق (قبل التسليم)</label>
                <input 
                  type="date" 
                  value={todoDate}
                  onChange={(e) => setTodoDate(e.target.value)}
                  className="w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-blue-500 text-right"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xxs text-slate-400 font-bold block">مستوى الأهمية (الأولوية)</label>
                <select 
                  value={todoPriority}
                  onChange={(e) => setTodoPriority(e.target.value as any)}
                  className="w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-blue-505"
                >
                  <option value="high">له أهمية قصوى 🔴</option>
                  <option value="medium">متوسط الأهمية 🟡</option>
                  <option value="low">عادي / بسيط 🔵</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xxs text-slate-400 font-bold block">تفاصيل أو تعليمات التسليم (اختياري)</label>
              <textarea 
                value={todoDesc}
                onChange={(e) => setTodoDesc(e.target.value)}
                placeholder="مثال: الشيت مطبوع ورقياً ويرفق معه الكود البرمجي بملف وورد..."
                rows={3}
                className="w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-right font-sans resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-blue-500/10"
            >
              <Plus className="h-4.5 w-4.5" />
              <span>جدولة وتسجيل التكليف الأكاديمي</span>
            </button>
          </form>

        </div>

        {/* RIGHT COLUMN: Task Lists and Filters */}
        <div className="lg:col-span-12 xl:col-span-7 space-y-6">
          
          <div className="bg-[#14141A] p-6 rounded-3xl border border-slate-800 space-y-6">
            
            {/* Header controls and filters bar */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-slate-850 pb-4">
              
              {/* Filter tabs */}
              <div className="flex items-center gap-1 bg-[#09090C] p-1 rounded-xl border border-slate-800 flex-wrap">
                <button
                  type="button"
                  onClick={() => setFilterStatus('all')}
                  className={`py-1.5 px-3 rounded-lg text-xxs font-bold transition-all cursor-pointer ${
                    filterStatus === 'all'
                      ? 'bg-slate-800 text-white font-extrabold'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  الكل
                </button>
                <button
                  type="button"
                  onClick={() => setFilterStatus('pending')}
                  className={`py-1.5 px-3 rounded-lg text-xxs font-bold transition-all cursor-pointer ${
                    filterStatus === 'pending'
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/15'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  قيد الانتظار ({pendingTasksCount})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterStatus('completed')}
                  className={`py-1.5 px-3 rounded-lg text-xxs font-bold transition-all cursor-pointer ${
                    filterStatus === 'completed'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  المكتملة ({completedTasksCount})
                </button>
              </div>

              {/* Priority Dropdown filter */}
              <div className="flex items-center gap-2 justify-end">
                <span className="text-xxs text-slate-500 font-bold shrink-0">فلترة الأهمية:</span>
                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value as any)}
                  className="bg-[#09090C] border border-slate-800 rounded-xl px-3 py-1.5 text-xxs text-slate-300 focus:outline-none focus:border-blue-500"
                >
                  <option value="all">كل الأولويات</option>
                  <option value="high">أولوية قصوى فقط 🔴</option>
                  <option value="medium">أولوية متوسطة فقط 🟡</option>
                  <option value="low">أولوية عادية فقط 🔵</option>
                </select>
              </div>

            </div>

            {/* Tasks list display */}
            <div className="space-y-4">
              {filteredTasks.length > 0 ? (
                filteredTasks.map((task) => {
                  return (
                    <div 
                      key={task.id}
                      className={`p-4.5 rounded-2xl border transition-all duration-300 relative group flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                        task.completed 
                          ? 'bg-[#090D10]/40 border-emerald-500/10 opacity-75' 
                          : 'bg-[#0F0F14] border-slate-850 hover:border-slate-800 shadow-md'
                      }`}
                    >
                      
                      {/* Left actions: Toggle checkbox / Delete */}
                      <div className="flex items-center gap-2 md:order-1 w-full md:w-auto justify-between md:justify-end">
                        <button
                          type="button"
                          onClick={() => handleDeleteTask(task.id)}
                          className="text-slate-600 hover:text-[#EF4444] hover:bg-[#1A1115] p-2 rounded-xl transition cursor-pointer order-2 md:order-1"
                          title="حذف التكليف"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleToggleComplete(task.id)}
                          className={`py-1.5 px-3 rounded-xl text-xxs font-bold transition flex items-center gap-1.5 cursor-pointer order-1 md:order-2 ${
                            task.completed
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : 'bg-blue-600 hover:bg-blue-500 text-white'
                          }`}
                        >
                          {task.completed ? (
                            <>
                              <CheckCircle className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                              <span>مكتمل ومسلَّم</span>
                            </>
                          ) : (
                            <>
                              <Circle className="h-3.5 w-3.5 text-white/80 shrink-0" />
                              <span>تأكيد التسليم والإنجاز</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Right info detail: Title, Course, Priority badge, Due date info */}
                      <div className="space-y-2 text-right md:order-2 flex-1">
                        <div className="flex items-center gap-2 justify-end flex-wrap leading-tight">
                          <h4 className={`text-xs sm:text-sm font-extrabold ${task.completed ? 'text-slate-400 line-through' : 'text-slate-100'}`}>
                            {task.title}
                          </h4>
                          <span className={`text-[9.5px] px-2 py-0.5 rounded-md border text-xxs font-bold shrink-0 ${getPriorityColor(task.priority)}`}>
                            {getPriorityText(task.priority)}
                          </span>
                        </div>

                        {task.description && (
                          <p className="text-xxs text-slate-500 leading-relaxed font-sans max-w-xl">
                            {task.description}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center justify-end gap-4 text-[10.5px] font-mono text-slate-400 pt-1 border-t border-slate-900/50">
                          <div className="flex items-center gap-1 font-sans justify-end">
                            <span className="text-slate-300 font-bold">{task.subject}</span>
                            <span className="text-slate-500 text-xxs">:المساق</span>
                          </div>
                          
                          <div className="flex items-center gap-1">
                            <span className={task.completed ? 'text-slate-500' : 'text-amber-400 font-bold'}>{task.dueDate}</span>
                            <Calendar className="h-3.5 w-3.5 text-slate-500" />
                          </div>
                        </div>

                      </div>

                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12 border border-dashed border-slate-805 rounded-2xl text-xs text-slate-500 bg-[#0d0d10]/30 space-y-2">
                  <div className="p-3 bg-slate-900 rounded-full w-12 h-12 mx-auto flex items-center justify-center">
                    <ListTodo className="h-5 w-5 text-slate-500" />
                  </div>
                  <p className="font-sans font-semibold text-slate-400 text-xs">لا توجد تكليفات مطابقة للتصفية الحالية</p>
                  <p className="text-[10px] text-slate-500">سجل تسليماتك بالأولوية اليومية والتواريخ لمتابعتها بدقة.</p>
                </div>
              )}
            </div>

          </div>

          {/* AI Advisor Card */}
          <div className="bg-gradient-to-br from-[#101920] to-[#12141C] p-5 rounded-3xl border border-slate-800 space-y-2 text-right">
            <div className="flex items-center justify-end gap-2 text-xs">
              <span className="font-extrabold text-blue-400">مستشار مَنارْ الأكاديمي الذكي</span>
              <Sparkles className="h-4.5 w-4.5 text-blue-400" />
            </div>
            <p className="text-slate-400 text-xxs leading-relaxed font-sans">
              يساعدك تنظيم التكليفات الأكاديمية وربط شيتات المواد في الحصول على تفوق مستمر وتجنب ضغوط لجان الامتحانات الختامية. ابدأ دائماً بالمهام المصنفة كـ <strong>"أولوية قصوى"</strong> لتحسين أدائك الفعلي.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
