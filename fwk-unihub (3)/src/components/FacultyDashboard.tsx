/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Award, CheckCircle, AlertCircle, FileText, UploadCloud, Users, Sparkles,
  BookOpen, Edit3, ClipboardList, BarChart, FileJson, Check, Plus, Trash, Trash2, ShieldCheck, PlayCircle,
  Bell, FileDown, Send
} from 'lucide-react';
import { motion } from 'motion/react';
import { Student } from '../types';

interface FacultyDashboardProps {
  faculty: Student;
}

interface StudentGradeRecord {
  studentId: string;
  studentName: string;
  subjectCode: string;
  subjectName: string;
  midtermScore: number;
  finalScore: number;
  practicalScore: number;
  semesterWork: number;
  total: number;
  grade: string;
  gpa: string;
  uploadedBy: string;
}

interface CustomPublishedQuiz {
  id: string;
  subjectName: string;
  subjectCode: string;
  lectureName: string;
  questions: {
    questionText: string;
    type: 'mcq' | 'true_false' | 'essay';
    options?: string[];
    correctAnswer: string;
    explanation: string;
  }[];
  publishedAt: string;
}

export default function FacultyDashboard({ faculty }: FacultyDashboardProps) {
  // Navigation
  const [activeSubTab, setActiveSubTab] = useState<'stats' | 'grades' | 'quizzes' | 'classroom' | 'attendance'>('stats');

  // Classroom Management States
  const [pubSubject, setPubSubject] = useState(
    faculty.courses && faculty.courses.length > 0 
      ? faculty.courses[0] 
      : 'الذكاء الاصطناعي وهندسة المعرفة'
  );
  const [pubTitle, setPubTitle] = useState('');
  const [pubContent, setPubContent] = useState('');
  const [pubAlertType, setPubAlertType] = useState<'announce' | 'assignment' | 'urgent'>('announce');
  const [pubAttachments, setPubAttachments] = useState<any[]>([]);
  const [pubFileName, setPubFileName] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);
  
  const [facultyFeed, setFacultyFeed] = useState<any[]>([]);
  const [isFeedLoading, setIsFeedLoading] = useState(false);

  const fetchFacultyFeed = async () => {
    try {
      setIsFeedLoading(true);
      const res = await fetch('/api/classroom/feed');
      if (res.ok) {
        const result = await res.json();
        const allFeed = result.data || [];
        const teachCourses = faculty.courses || [];
        const filtered = allFeed.filter((post: any) =>
          !teachCourses.length || teachCourses.includes(post.subject)
        );
        setFacultyFeed(filtered);
      }
    } catch (err) {
      console.warn("Failed to fetch faculty feed:", err);
    } finally {
      setIsFeedLoading(false);
    }
  };

  useEffect(() => {
    fetchFacultyFeed();
  }, []);

  // Stats states
  const [totalUsersCount, setTotalUsersCount] = useState(1);
  const [studentsWithGrades, setStudentsWithGrades] = useState(0);
  const [gradesAvg, setGradesAvg] = useState(85.5);

  // Grades input states
  const [pastedGradesText, setPastedGradesText] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileBase64, setFileBase64] = useState('');
  const [fileType, setFileType] = useState('');
  const [subjectCode, setSubjectCode] = useState('CS322');
  const [subjectName, setSubjectName] = useState(
    faculty.courses && faculty.courses.length > 0 
      ? faculty.courses[0] 
      : 'الذكاء الاصطناعي وهندسة المعرفة'
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  
  // Results of parsed grades from server
  const [parsedGrades, setParsedGrades] = useState<StudentGradeRecord[]>([]);
  const [savedGradesList, setSavedGradesList] = useState<StudentGradeRecord[]>([]);

  // Manual input and dynamic scales grading states
  const [gradingMethod, setGradingMethod] = useState<'ai' | 'manual'>('manual');
  const [gradingSystem, setGradingSystem] = useState<'credit' | 'traditional'>('credit');
  const [manualStudentId, setManualStudentId] = useState('');
  const [manualStudentName, setManualStudentName] = useState('');
  const [manualCreditHours, setManualCreditHours] = useState(3);
  const [manualMidterm, setManualMidterm] = useState('');
  const [manualSemesterWork, setManualSemesterWork] = useState('');
  const [manualPractical, setManualPractical] = useState('');
  const [manualFinal, setManualFinal] = useState('');

  const handleManualGradeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualStudentId.trim() || !manualStudentName.trim() || !subjectCode.trim() || !subjectName.trim()) {
      alert("الرجاء إدخال كافة الحقول المطلوبة (رقم الطالب، اسم الطالب، رمز المقرر واسم المقرر)");
      return;
    }

    setIsProcessing(true);
    try {
      const res = await fetch("/api/grades/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: manualStudentId,
          studentName: manualStudentName,
          subjectCode,
          subjectName,
          midtermScore: Number(manualMidterm || 0),
          finalScore: Number(manualFinal || 0),
          practicalScore: Number(manualPractical || 0),
          semesterWork: Number(manualSemesterWork || 0),
          creditHours: Number(manualCreditHours || 3),
          system: gradingSystem,
          uploadedBy: faculty.name
        })
      });

      const data = await res.json();
      if (res.ok) {
        setManualStudentId('');
        setManualStudentName('');
        setManualMidterm('');
        setManualSemesterWork('');
        setManualPractical('');
        setManualFinal('');
        alert("🎉 تم رصد وحفظ درجة الطالب بنجاح!");
        loadSystemData();
      } else {
        alert(data.error || "فشل رصد درجة الطالب.");
      }
    } catch (err) {
      console.error(err);
      alert("حدث خطأ في الاتصال بالشبكة.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDeleteGrade = async (studentId: string, subjectCode: string) => {
    if (!window.confirm("هل أنت متأكد من حذف هذه الدرجة بالكامل من قاعدة البيانات؟")) return;
    try {
      const res = await fetch("/api/grades/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId, subjectCode })
      });
      if (res.ok) {
        alert("🗑️ تم حذف درجة الطالب الأكاديمية بنجاح!");
        loadSystemData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Custom quiz maker states
  const [quizSubject, setQuizSubject] = useState(
    faculty.courses && faculty.courses.length > 0 
      ? faculty.courses[0] 
      : 'الذكاء الاصطناعي وهندسة المعرفة'
  );
  const [quizCode, setQuizCode] = useState('CS322');
  const [quizLecture, setQuizLecture] = useState('مقدمة في خوارزميات البحث المستنير Heuristics');
  const [quizQuestions, setQuizQuestions] = useState<{
    questionText: string;
    type: 'mcq' | 'true_false' | 'essay';
    options: string[];
    correctAnswer: string;
    explanation: string;
  }[]>([
    {
      questionText: 'تعتبر خوارزمية A* Search خوارزمية بحث موجه (Heuristic) وتضمن الحل الأمثل دائماً إذا كانت الدالة المساعدة مقبولة (Admissible).',
      type: 'true_false',
      options: ['صح', 'خطأ'],
      correctAnswer: 'صح',
      explanation: 'نعم، خوارزمية A* تضمن الحل الأمثل والكامل بشرط أن تكون الدالة المساعدة (heuristic) مقبولة ومتحفظة لا تزيد عن التكلفة الحقيقية.'
    }
  ]);

  // Current adding question inputs
  const [qText, setQText] = useState('');
  const [qType, setQType] = useState<'mcq' | 'true_false' | 'essay'>('mcq');
  const [qOptA, setQOptA] = useState('');
  const [qOptB, setQOptB] = useState('');
  const [qOptC, setQOptC] = useState('');
  const [qOptD, setQOptD] = useState('');
  const [qAns, setQAns] = useState('');
  const [qExpl, setQExpl] = useState('');

  const [publishedQuizzes, setPublishedQuizzes] = useState<CustomPublishedQuiz[]>([]);

  // Load overall system statistics and grades
  const loadSystemData = async () => {
    try {
      // 1. Fetch total users
      const usersRes = await fetch('/api/get-users');
      if (usersRes.ok) {
        const users = await usersRes.json();
        setTotalUsersCount(users.length || 1);
      }

      // 2. Fetch all grades
      const gradesRes = await fetch('/api/grades');
      if (gradesRes.ok) {
        const grades: StudentGradeRecord[] = await gradesRes.json();
        const teachCourses = faculty.courses || [];
        const filteredGrades = grades.filter(g => 
          (!teachCourses.length || teachCourses.includes(g.subjectName))
        );
        setSavedGradesList(filteredGrades);
        setStudentsWithGrades(new Set(filteredGrades.map(g => g.studentId)).size);
        
        if (filteredGrades.length > 0) {
          const sum = filteredGrades.reduce((acc, g) => acc + g.total, 0);
          setGradesAvg(Math.round((sum / filteredGrades.length) * 10) / 10);
        } else {
          setGradesAvg(0);
        }
      }
    } catch (err) {
      console.warn('Could not load database records for analytics:', err);
    }
  };

  const loadPublishedQuizzes = async () => {
    try {
      const res = await fetch('/api/classroom/quizzes');
      if (res.ok) {
        const result = await res.json();
        const serverQuizzes = result.data || [];
        const teachCourses = faculty.courses || [];
        const filtered = serverQuizzes.filter((quiz: any) =>
          !teachCourses.length || teachCourses.includes(quiz.subjectName)
        );
        setPublishedQuizzes(filtered);
      }
    } catch (err) {
      console.warn("Could not load published quizzes from API, falling back to local:", err);
      const qStorage = localStorage.getItem('EDUMIND_PUBLISHED_QUIZZES');
      if (qStorage) {
        try {
          setPublishedQuizzes(JSON.parse(qStorage));
        } catch (e) {}
      }
    }
  };

  useEffect(() => {
    loadSystemData();
    loadPublishedQuizzes();
  }, []);

  // Handle uploaded grading spreadsheet file
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setFileType(file.type);

    const reader = new FileReader();
    reader.onload = () => {
      const base64Str = reader.result as string;
      const cleanBase64 = base64Str.split(',')[1];
      setFileBase64(cleanBase64);
    };
    reader.readAsDataURL(file);
  };

  // Submit grading sheet or list text to AI for auto division
  const handleGradesParserSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pastedGradesText.trim() && !fileBase64) {
      setErrorMessage('من فضلك الصق جدول الدرجات أو ارفع ملف درجات المادة المعتمد أولاً للتحليل بنجاح.');
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);
    setSuccessMessage(null);
    setParsedGrades([]);

    try {
      const response = await fetch('/api/doctor/upload-grades', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          rawText: pastedGradesText,
          base64Data: fileBase64,
          fileName: fileName,
          fileType: fileType,
          subjectCode: subjectCode,
          subjectName: subjectName,
          uploadedBy: faculty.name
        }),
      });

      const result = await response.json();
      if (!response.ok || result.error) {
        throw new Error(result.error || 'عذراً، فشل الذكاء الاصطناعي في تقسيم أو توزيع الدرجات.');
      }

      setParsedGrades(result.data);
      setSuccessMessage(`نجح بالكامل! تم فك تشفير وتوزيع درجات عدد (${result.parsedCount}) طلاب وتعيين تقديراتهم التراكمية وGPAs المطابقة للوائح.`);
      setPastedGradesText('');
      setFileName('');
      setFileBase64('');
      
      // Reload grades database list
      loadSystemData();
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'فشل رصد وتوزيع الدرجات الأكاديمية بالذكاء الاصطناعي. الرجاء مراجعة التنسيق والمحاولة لاحقاً.');
    } finally {
      setIsProcessing(false);
    }
  };

  // Classroom publishing utilities
  const handlePublishClassroomPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pubTitle.trim() || !pubContent.trim()) {
      alert("الرجاء تعبئة موضوع وعنوان المنشور تفادياً للحقول الفارغة");
      return;
    }

    setIsPublishing(true);
    try {
      const res = await fetch("/api/classroom/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: pubSubject,
          title: pubTitle,
          content: pubContent,
          author: faculty.name,
          role: faculty.role,
          attachments: pubAttachments,
          alertType: pubAlertType
        })
      });

      const data = await res.json();
      if (res.ok) {
        setPubTitle('');
        setPubContent('');
        setPubAttachments([]);
        setPubFileName('');
        alert("🎉 تم نشره بنجاح للطلاب وتزامن على قاعدة البيانات الأكاديمية!");
        fetchFacultyFeed();
      } else {
        alert(data.error || "فشل نشر هذا المنشور حالياً.");
      }
    } catch (err) {
      console.warn(err);
      alert("خطأ اتصال بالشبكة أثناء ترحيل المنشور.");
    } finally {
      setIsPublishing(false);
    }
  };

  const handleDeleteClassroomPost = async (id: string) => {
    if (!window.confirm("هل أنت متأكد من إزالة هذا المنشور بالكامل من سحابة الكلاس روم؟")) return;
    try {
      const res = await fetch("/api/classroom/delete-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        fetchFacultyFeed();
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const handleDocAttachmentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPubFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const base64Str = reader.result as string;
      const cleanBaseStr = base64Str.split(',')[1] || '';
      setPubAttachments([
        {
          name: file.name,
          type: file.type,
          size: (file.size / (1024 * 1024)).toFixed(1) + " MB",
          data: cleanBaseStr
        }
      ]);
    };
    reader.readAsDataURL(file);
  };

  // Add question to quiz builder
  const handleAddQuestion = () => {
    if (!qText.trim()) return;

    const newQ = {
      questionText: qText,
      type: qType,
      options: qType === 'mcq' ? [qOptA, qOptB, qOptC, qOptD].filter(Boolean) : qType === 'true_false' ? ['صح', 'خطأ'] : undefined,
      correctAnswer: qAns || (qType === 'true_false' ? 'صح' : ''),
      explanation: qExpl
    };

    setQuizQuestions([...quizQuestions, newQ as any]);
    
    // Reset individual inputs
    setQText('');
    setQOptA('');
    setQOptB('');
    setQOptC('');
    setQOptD('');
    setQAns('');
    setQExpl('');
  };

  // Delete question from quiz builder
  const handleDeleteQBuilder = (index: number) => {
    setQuizQuestions(quizQuestions.filter((_, idx) => idx !== index));
  };

  // Publish Quiz to server storage / LocalStorage
  const handlePublishQuiz = async () => {
    if (quizQuestions.length === 0) {
      alert('يجب إضافة سؤال واحد على الأقل قبل النشر!');
      return;
    }

    const newQuiz = {
      subjectName: quizSubject,
      subjectCode: quizCode,
      lectureName: quizLecture,
      questions: quizQuestions
    };

    try {
      const response = await fetch('/api/classroom/quizzes/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newQuiz)
      });

      if (!response.ok) {
        throw new Error('فشل نشر التقييم على الخادم.');
      }

      const resData = await response.json();
      if (resData.status === 'success') {
        const serverQuiz = resData.data;
        const updated = [serverQuiz, ...publishedQuizzes];
        setPublishedQuizzes(updated);
        localStorage.setItem('EDUMIND_PUBLISHED_QUIZZES', JSON.stringify(updated));

        // Create an automated alert announcement in feed about this quiz!
        try {
          await fetch('/api/classroom/publish', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              subject: quizSubject,
              title: `📋 تقييم إلكتروني عاجل: ${quizLecture}`,
              content: `بموجب قرار عضو هيئة التدريس، تم تعميم اختبار إلكتروني فوري لقياس الفهم والاستيعاب لطلاب المادة.`,
              author: faculty.name,
              role: faculty.role || 'doctor',
              alertType: 'urgent',
              attachments: []
            })
          });
        } catch (e) {
          console.warn("Could not auto-post notification:", e);
        }

        alert(`تم نشر مادة [${quizSubject}] بنجاح للطلاب المسجلين على السيرفر وتم إرسال إشعار فوري للجميع!`);
        
        // Reset quiz maker fields
        setQuizLecture('');
        setQuizQuestions([]);
      }
    } catch (err: any) {
      alert(err.message || 'حدث خطأ أثناء رصد الاختبار على السيرفر.');
    }
  };

  // Delete published quiz
  const handleDeletePublishedQuiz = async (id: string) => {
    try {
      const response = await fetch('/api/classroom/quizzes/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      if (response.ok) {
        const filtered = publishedQuizzes.filter(q => q.id !== id);
        setPublishedQuizzes(filtered);
        localStorage.setItem('EDUMIND_PUBLISHED_QUIZZES', JSON.stringify(filtered));
        alert('تمت إزالة التقييم بنجاح من جميع حسابات الطلاب المسجلين بالخادم!');
      }
    } catch (err) {
      alert('فشلت عملية إزالة الاختبار من الخادم الرئيسي.');
    }
  };

  return (
    <div id="faculty_dashboard_root" className="space-y-8 text-right">

      {/* Hero Welcome banner */}
      <div className="bg-gradient-to-l from-emerald-900/40 via-[#111114] to-emerald-950/20 p-6 rounded-3xl border border-emerald-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="order-2 md:order-1 flex items-center gap-4 text-center md:text-right">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/10 inline-block uppercase font-mono">
              الأكاديمية واللوائح الحكومية {faculty.role === 'doctor' ? 'الدرجة: دكتور' : 'المسمى: معيد مادة'}
            </span>
            <h2 className="text-xl md:text-2xl font-black mt-2 text-white">
              بوابة أعضاء هيئة التدريس والكنترول الذكي
            </h2>
            <p className="text-slate-400 text-xs mt-1.5 leading-relaxed max-w-xl">
              مرحباً بك، سيادة {faculty.name}. تتيح لك هذه المنصة رصد درجات الطلاب، تقسيم النتائج تلقائياً بالذكاء الاصطناعي، ونشر الواجبات والامتحانات الإلكترونية فوراً لطلاب كليتك.
            </p>
          </div>
        </div>
        <div className="order-1 md:order-2 w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center font-bold text-white shadow-[0_0_20px_rgba(16,185,129,0.35)] shrink-0">
          <ShieldCheck className="h-8 w-8 text-white" />
        </div>
      </div>

      {/* Tabs navigation */}
      <div id="faculty_tabs_wrapper" className="flex items-center justify-end border-b border-slate-800 pb-1 gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveSubTab('classroom')}
          className={`py-2 px-5 font-bold text-xs transition border-b-2 flex items-center justify-end gap-2 shrink-0 cursor-pointer ${
            activeSubTab === 'classroom'
              ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <span>ساحة الكلاس روم ونشر المحاضرات 📚</span>
          <BookOpen className="h-4 w-4" />
        </button>

        <button
          onClick={() => setActiveSubTab('attendance')}
          className={`py-2 px-5 font-bold text-xs transition border-b-2 flex items-center justify-end gap-2 shrink-0 cursor-pointer ${
            activeSubTab === 'attendance'
              ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <span>رصد الحضور والغياب للسكاشن ☑️</span>
          <ClipboardList className="h-4 w-4" />
        </button>

        <button
          onClick={() => setActiveSubTab('quizzes')}
          className={`py-2 px-5 font-bold text-xs transition border-b-2 flex items-center justify-end gap-2 shrink-0 cursor-pointer ${
            activeSubTab === 'quizzes'
              ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <span>نشر وإعداد الامتحانات الذكية</span>
          <ClipboardList className="h-4 w-4" />
        </button>

        <button
          onClick={() => setActiveSubTab('grades')}
          className={`py-2 px-5 font-bold text-xs transition border-b-2 flex items-center justify-end gap-2 shrink-0 cursor-pointer ${
            activeSubTab === 'grades'
              ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <span>رصد وتوزيع الدرجات {parsedGrades.length > 0 && `(${parsedGrades.length})`}</span>
          <UploadCloud className="h-4 w-4" />
        </button>

        <button
          onClick={() => setActiveSubTab('stats')}
          className={`py-2 px-5 font-bold text-xs transition border-b-2 flex items-center justify-end gap-2 shrink-0 cursor-pointer ${
            activeSubTab === 'stats'
              ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <span>لوحة الأداء الأكاديمي الشامل</span>
          <BarChart className="h-4 w-4" />
        </button>
      </div>

      {/* SUB TAB VIEWS AREA */}
      <div>

        {/* VIEW: ATTENDANCE CONTROL REGISTER */}
        {activeSubTab === 'attendance' && (
          <FacultyAttendanceManager faculty={faculty} />
        )}
        
        {/* VIEW 0: CLASSROOM MANAGEMENT */}
        {activeSubTab === 'classroom' && (
          <div className="space-y-6 text-right animate-fade-in" dir="rtl">
            
            {/* Split publisher dashboard layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Form card on the right */}
              <div className="lg:col-span-1 bg-[#14141E] p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center gap-2 justify-end pb-2 border-b border-slate-850">
                  <span className="text-xs font-black text-white">نشر مقرر / تنبيه دراسي جديد 📢</span>
                  <Send className="h-4.5 w-4.5 text-emerald-400" />
                </div>

                <form onSubmit={handlePublishClassroomPost} className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold">المقرر الدراسي المستهدف:</label>
                    <select
                      value={pubSubject}
                      onChange={(e) => setPubSubject(e.target.value)}
                      className="w-full bg-[#0D0D10] border border-slate-850 hover:border-slate-800 rounded-xl py-2 px-3 text-xs text-white outline-none focus:border-emerald-500 cursor-pointer"
                    >
                      {faculty.courses && faculty.courses.length > 0 ? (
                        faculty.courses.map((course: string, idx: number) => (
                          <option key={idx} value={course}>{course}</option>
                        ))
                      ) : (
                        <>
                          <option value="الذكاء الاصطناعي وهندسة المعرفة">الذكاء الاصطناعي وهندسة المعرفة</option>
                          <option value="تحليل وتصميم الخوارزميات">تحليل وتصميم الخوارزميات</option>
                          <option value="هندسة البرمجيات">هندسة البرمجيات</option>
                          <option value="نظم قواعد البيانات">نظم قواعد البيانات</option>
                        </>
                      )}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold">نوع المنشور / التنبيه:</label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { id: 'announce', label: 'إعلان عام 📢' },
                        { id: 'assignment', label: 'تكليف 📁' },
                        { id: 'urgent', label: 'عاجل جداً 🚨' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setPubAlertType(item.id as any)}
                          className={`py-1.5 px-1 text-[9px] font-bold rounded-lg cursor-pointer border text-center transition ${
                            pubAlertType === item.id
                              ? 'bg-emerald-600/10 border-emerald-500 text-emerald-400 font-extrabold'
                              : 'bg-slate-900/50 border-slate-855 text-slate-400 hover:text-slate-300'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold">عنوان المادة الأكاديمية أو المحاضرة:</label>
                    <input
                      type="text"
                      value={pubTitle}
                      onChange={(e) => setPubTitle(e.target.value)}
                      placeholder="مثال: المحاضرة الثالثة: هياكل البيانات المتقدمة"
                      className="w-full bg-[#0D0D10] border border-slate-855 hover:border-slate-850 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold">تفاصيل المحتوى الأكاديمي والتعليمات:</label>
                    <textarea
                      value={pubContent}
                      onChange={(e) => setPubContent(e.target.value)}
                      placeholder="اكتب هنا عناصر المحاضرة أو توجيهات التكليف بوضوح لكي تظهر فورياً للطلاب..."
                      rows={6}
                      className="w-full bg-[#0D0D10] border border-slate-855 hover:border-slate-850 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 outline-none focus:border-emerald-500 resize-none"
                    />
                  </div>

                  {/* Attachment selector */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold">إرفاق مستند أو عرض تقديسي (اختياري) 📂:</label>
                    <div className="relative group">
                      <input
                        type="file"
                        onChange={handleDocAttachmentChange}
                        className="absolute inset-0 opacity-0 cursor-pointer z-10 w-full h-full"
                      />
                      <div className="p-3 bg-slate-900 border border-dashed border-slate-800 group-hover:border-emerald-550/40 rounded-xl text-center transition-all">
                        <UploadCloud className="h-5 w-5 text-slate-500 mx-auto mb-1 animate-pulse" />
                        <span className="text-[10px] text-slate-400 font-bold block truncate">
                          {pubFileName ? `تم اختيار: ${pubFileName}` : 'اضغط هنا لرفع كتاب أو ملف PDF / PPTX'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isPublishing}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md shadow-emerald-950/20 cursor-pointer"
                  >
                    <span>{isPublishing ? "جاري النشر والمزامنة..." : "نشر وإرسال للطلاب الآن"}</span>
                  </button>
                </form>
              </div>

              {/* Feed List on the left */}
              <div className="lg:col-span-2 space-y-4">
                <div className="bg-[#111115] border border-slate-800 p-4 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white block">مراقبة منشورات الكلاس روم الأكاديمية النشطة</span>
                    <p className="text-[10px] text-slate-500 mt-0.5">يمكنك مراجعة المنشورات، تعقب تلاخيص الطلاب، وإزالتها عند انتهاء الغرض.</p>
                  </div>
                  <button
                    onClick={() => fetchFacultyFeed()}
                    className="px-3 py-1.5 bg-[#14141E] hover:bg-[#1a1a26] border border-slate-800 text-slate-300 text-xxs font-bold rounded-lg transition"
                  >
                    🔄 تحديث قائمة الساحة
                  </button>
                </div>

                {isFeedLoading ? (
                  <div className="text-center py-12 bg-[#0D0D10] border border-slate-850 rounded-2xl">
                    <div className="animate-spin rounded-full h-6 w-6 border-2 border-emerald-500 border-t-transparent mx-auto mb-2" />
                    <span className="text-xs text-slate-500">جاري تحميل المنشورات...</span>
                  </div>
                ) : facultyFeed.length === 0 ? (
                  <div className="text-center py-12 bg-[#0D0D10] border border-slate-850 rounded-2xl">
                    <span className="text-xs text-slate-500 block">لا يوجد منشورات مصنفة أو مضافة لهذه المادة بعد.</span>
                  </div>
                ) : (
                  facultyFeed.map((post) => (
                    <div key={post.id} className="bg-[#111115] border border-slate-800 p-5 rounded-2xl space-y-3 relative group text-right" dir="rtl">
                      <div className="flex items-center justify-between border-b border-slate-850 pb-2.5">
                        <button
                          type="button"
                          onClick={() => handleDeleteClassroomPost(post.id)}
                          className="px-2.5 py-1 text-xxs bg-red-650/10 hover:bg-red-650/25 border border-red-500/10 text-red-400 rounded cursor-pointer transition"
                        >
                          إزالة المنشور 🗑️
                        </button>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            post.alertType === 'urgent' ? 'bg-red-500/10 text-red-400' :
                            post.alertType === 'assignment' ? 'bg-amber-500/10 text-amber-400' :
                            'bg-blue-500/10 text-blue-400'
                          }`}>
                            {post.alertType === 'urgent' ? 'تنبيه عاجل 🚨' :
                             post.alertType === 'assignment' ? 'تكليف دراسي 📝' :
                             'منشور عام 📢'}
                          </span>
                          <span className="text-xxs font-bold text-slate-200 font-mono">{post.subject}</span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-350 leading-relaxed truncate whitespace-pre-wrap">{post.text}</p>
                      
                      {post.attachments && post.attachments.length > 0 && (
                        <div className="bg-[#000000]/20 p-2.5 rounded-lg border border-slate-900 text-xxs font-mono text-slate-300 flex items-center gap-1.5 justify-end">
                          <span className="text-slate-100 font-bold">{post.attachments[0].name} ({post.attachments[0].size})</span>
                          <span>ملف مرفق:</span>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>

            </div>

          </div>
        )}

        {/* VIEW 1: STATS */}
        {activeSubTab === 'stats' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-[#111114] p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div>
                  <h5 className="text-[10px] text-slate-500 font-bold uppercase">الطلاب المسجلون بالمنصة</h5>
                  <div className="text-3xl font-black text-white mt-1 font-mono">{totalUsersCount}</div>
                  <p className="text-[9px] text-slate-400 mt-1">طالباً مسجلاً من كليتكم</p>
                </div>
                <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400">
                  <Users className="h-5 w-5" />
                </div>
              </div>

              <div className="bg-[#111114] p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div>
                  <h5 className="text-[10px] text-slate-500 font-bold uppercase">عدد رصد الدرجات المسجلة</h5>
                  <div className="text-3xl font-black text-emerald-400 mt-1 font-mono">{savedGradesList.length}</div>
                  <p className="text-[9px] text-emerald-500/80 mt-1">عمليات رصد وتوزيع مأهولة</p>
                </div>
                <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400">
                  <CheckCircle className="h-5 w-5" />
                </div>
              </div>

              <div className="bg-[#111114] p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div>
                  <h5 className="text-[10px] text-slate-500 font-bold uppercase">متوسط درجات المادة</h5>
                  <div className="text-3xl font-black text-amber-400 mt-1 font-mono">%{gradesAvg}</div>
                  <p className="text-[9px] text-slate-400 mt-1">بناء على النتائج والتقارير المرفوعة</p>
                </div>
                <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400">
                  <Award className="h-5 w-5" />
                </div>
              </div>

            </div>

            <div className="bg-[#111114] rounded-2xl border border-slate-800 p-6 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center justify-end gap-2 border-b border-slate-800 pb-3">
                <span>سجلات الطلاب ورصد الدرجات العام للكلي والجامعي</span>
                <ClipboardList className="h-4.5 w-4.5 text-blue-400" />
              </h3>

              {savedGradesList.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs">
                  لم يتم رصد أو وتوزيع درجات أي مادة دراسية للطلاب بـ ID المسجل لديهم بعد. تفضل بزيارة تبويب "رصد وتوزيع الدرجات" للبدء بالتحميل فوراً.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-bold">
                        <th className="py-2 px-3">الرقم الأكاديمي</th>
                        <th className="py-2 px-3">اسم الطالب</th>
                        <th className="py-2 px-3">المقرر الدراسي</th>
                        <th className="py-2 px-3">رصد أعمال السنة</th>
                        <th className="py-2 px-3">التحريري</th>
                        <th className="py-2 px-3">المجموع الكلي</th>
                        <th className="py-2 px-3">التقدير</th>
                        <th className="py-2 px-3 font-mono">GPA</th>
                        <th className="py-2 px-3">المسؤول</th>
                        <th className="py-2 px-3 text-center">إجراءات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {savedGradesList.map((grade, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/20 text-slate-300">
                          <td className="py-2.5 px-3 font-mono text-slate-400">{grade.studentId}</td>
                          <td className="py-2.5 px-3 font-semibold text-white">{grade.studentName}</td>
                          <td className="py-2.5 px-3 text-slate-400 text-xxs">{grade.subjectName} ({grade.subjectCode})</td>
                          <td className="py-2.5 px-3 text-slate-400">{grade.midtermScore + grade.semesterWork + grade.practicalScore} / 40</td>
                          <td className="py-2.5 px-3 text-slate-400">{grade.finalScore} / 60</td>
                          <td className="py-2.5 px-3 font-bold text-blue-400">{grade.total} / 100</td>
                          <td className="py-2.5 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              grade.grade.includes('امتياز') ? 'bg-emerald-500/10 text-emerald-400' :
                              grade.grade.includes('جيد جداً') ? 'bg-blue-500/10 text-blue-400' :
                              grade.grade.includes('جيد') ? 'bg-indigo-500/10 text-indigo-400' :
                              'bg-rose-500/10 text-rose-400'
                            }`}>
                              {grade.grade}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 font-mono text-slate-400">{grade.gpa}</td>
                          <td className="py-2.5 px-3 text-slate-500 text-xxs">{grade.uploadedBy}</td>
                          <td className="py-2.5 px-3 text-center">
                            <button
                              onClick={() => handleDeleteGrade(grade.studentId, grade.subjectCode)}
                              className="p-1 px-2.5 bg-red-650/10 hover:bg-red-650/20 text-red-400 border border-red-500/10 rounded cursor-pointer transition text-[10px]"
                              title="حذف السجل نهائياً"
                            >
                              إلغاء 🗑️
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEW 2: GRADES UPLOAD & DISTRIBUTION */}
        {activeSubTab === 'grades' && (
          <div className="space-y-6">
            
            <div id="grades_builder_form" className="bg-[#111114] p-6 rounded-2xl border border-slate-800 space-y-6">
              <div className="flex flex-col md:flex-row items-center justify-between border-b border-slate-800 pb-4 gap-4">
                
                {/* Method selector buttons */}
                <div className="flex items-center bg-[#070709] border border-slate-850 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setGradingMethod('ai')}
                    className={`px-4 py-2 rounded-lg text-xxs font-bold transition cursor-pointer ${
                      gradingMethod === 'ai'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    رصد بالملفات والذكاء الاصطناعي 📁
                  </button>
                  <button
                    type="button"
                    onClick={() => setGradingMethod('manual')}
                    className={`px-4 py-2 rounded-lg text-xxs font-bold transition cursor-pointer ${
                      gradingMethod === 'manual'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    رصد يدوي فوري مع احتساب المعدل ✍️
                  </button>
                </div>

                <div className="text-right">
                  <h3 className="text-md font-bold text-white flex items-center justify-end gap-2">
                    <span>مرصد أعمال السنة ودرجات الطلاب الذكي</span>
                    <Sparkles className="h-5 w-5 text-emerald-400" />
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1">الرصد والتصحيح التلقائي عن طريق نسخ لصق الدرجات بأي شكل، أو استيراد ملف PDF/CSV/XLSX مباشرة!</p>
                </div>
              </div>

              {gradingMethod === 'ai' ? (
                <form onSubmit={handleGradesParserSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="block text-xxs font-semibold text-slate-300">رمز الكود للمقرر</label>
                      <input
                        type="text"
                        required
                        value={subjectCode}
                        onChange={(e) => setSubjectCode(e.target.value)}
                        placeholder="مثال: CS312"
                        className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 text-right font-mono"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xxs font-semibold text-slate-300">اسم المادة بالكامل</label>
                      {faculty.courses && faculty.courses.length > 0 ? (
                        <select
                          value={subjectName}
                          onChange={(e) => setSubjectName(e.target.value)}
                          className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 text-right cursor-pointer"
                        >
                          {faculty.courses.map((course: string, idx: number) => (
                            <option key={idx} value={course}>{course}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="text"
                          required
                          value={subjectName}
                          onChange={(e) => setSubjectName(e.target.value)}
                          placeholder="مثال: هيكلة البيانات والبرمجة بالذكاء"
                          className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 text-right"
                        />
                      )}
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xxs font-semibold text-slate-300">أستاذ المادة (المسؤول)</label>
                      <input
                        type="text"
                        disabled
                        value={faculty.name}
                        className="w-full bg-slate-900/60 border border-slate-850 rounded-xl px-4 py-2.5 text-xs text-slate-400 text-right"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xxs text-slate-500">ادمج أسماء الطلاب وأرقامهم الأكاديمية والدرجات مفصولة بفواصل أو مسافات</span>
                      <label className="block text-xxs font-bold text-slate-300">أو لصق نص الدرجات والجدول بالكامل</label>
                    </div>
                    <textarea
                      rows={6}
                      value={pastedGradesText}
                      onChange={(e) => setPastedGradesText(e.target.value)}
                      placeholder="مثال للرصد السريع:
  123456, فتحي الكيلاني, أعمال السنة=15, تحريري=65, عملي=10
  778891, وسام ممدوح أحمد, أعمال السنة=18, تحريري=55, عملي=8
  (يمكنك نسخ ولصق الجدول بالكامل من ملفات إكسل أو ملف ممسوح ضوئياً!)"
                      className="w-full bg-[#070709] border border-slate-800 rounded-xl p-4 text-xs text-slate-100 placeholder-slate-650 focus:outline-none focus:border-emerald-500 text-right font-mono"
                    />
                  </div>

                  {/* File input / drag & drop mockup */}
                  <div className="border border-dashed border-slate-800 rounded-2xl p-6 hover:border-emerald-500 bg-[#0A0A0B] transition flex flex-col items-center justify-center text-center">
                    <input
                      type="file"
                      id="grades_file_picker"
                      onChange={handleFileChange}
                      accept=".csv,.txt,.pdf,.xlsx,.png,.jpg,.jpeg"
                      className="hidden"
                    />
                    <label htmlFor="grades_file_picker" className="cursor-pointer space-y-2 block w-full">
                      <UploadCloud className="h-10 w-10 text-slate-500 mx-auto" />
                      <div className="text-slate-300 font-bold text-xs">اسحب وأفلت كشوفات درجات المادة هنا، أو انقر للتصفح</div>
                      <div className="text-[10px] text-slate-500">PDF, Excel, Csv, TXT, Images (ما يصل إلى 20 ميجابايت)</div>
                      {fileName && (
                        <div className="mt-2 text-xxs text-emerald-400 font-bold">
                          ملف الكشف المستعد: {fileName}
                        </div>
                      )}
                    </label>
                  </div>

                  <div className="flex items-center justify-end pt-2">
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full md:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-emerald-950/25"
                    >
                      {isProcessing ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                          <span>جاري قراءة الملف وتفسير الدرجات بالذكاء الاصطناعي...</span>
                        </>
                      ) : (
                        <>
                          <span>تحليل وتوزيع ورصد الدرجات بالذكاء الاصطناعي</span>
                          <Sparkles className="h-4 w-4 text-emerald-200" />
                        </>
                      )}
                    </button>
                  </div>

                </form>
              ) : (
                <form onSubmit={handleManualGradeSubmit} className="space-y-4 text-right" dir="rtl">
                  <div className="bg-[#0B0B0C] border border-slate-850 p-4 rounded-xl text-xs text-slate-400">
                    رصد درجات طالب مفرد بنقرة واحدة وتحديث المعدل التراكمي (cGPA) والترتيب والمراكز القياسية للدفعة تلقائياً.
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <label className="block text-xxs font-semibold text-slate-300">الرقم الأكاديمي للطالب</label>
                      <input
                        type="text"
                        required
                        value={manualStudentId}
                        onChange={(e) => setManualStudentId(e.target.value)}
                        placeholder="مثال: 14201"
                        className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 text-right font-mono text-left"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xxs font-semibold text-slate-300">اسم الطالب بالكامل</label>
                      <input
                        type="text"
                        required
                        value={manualStudentName}
                        onChange={(e) => setManualStudentName(e.target.value)}
                        placeholder="مثال: فتحي الكيلاني"
                        className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 text-right"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xxs font-semibold text-slate-300">رمز كود المقرر</label>
                      <input
                        type="text"
                        required
                        value={subjectCode}
                        onChange={(e) => setSubjectCode(e.target.value)}
                        placeholder="مثال: CS322"
                        className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 text-right font-mono text-left"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xxs font-semibold text-slate-300">اسم المادة</label>
                      {faculty.courses && faculty.courses.length > 0 ? (
                        <select
                          value={subjectName}
                          onChange={(e) => setSubjectName(e.target.value)}
                          className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 text-right cursor-pointer"
                        >
                          {faculty.courses.map((course: string, idx: number) => (
                            <option key={idx} value={course}>{course}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="text"
                          required
                          value={subjectName}
                          onChange={(e) => setSubjectName(e.target.value)}
                          placeholder="مثال: الذكاء الاصطناعي وهندسة المعرفة"
                          className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 text-right"
                        />
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <div className="space-y-1">
                      <label className="block text-xxs font-semibold text-slate-300">نظام اللائحة الأكاديمية</label>
                      <select
                        value={gradingSystem}
                        onChange={(e: any) => setGradingSystem(e.target.value)}
                        className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 text-right cursor-pointer"
                      >
                        <option value="credit">ساعات معتمدة (Scale 4.0)</option>
                        <option value="traditional">لائحة قديمة (تقدير مئوي)</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xxs font-semibold text-slate-300">الساعات المعتمدة للمادة</label>
                      <select
                        value={manualCreditHours}
                        onChange={(e) => setManualCreditHours(Number(e.target.value))}
                        className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 text-right cursor-pointer"
                      >
                        <option value={1}>ساعة واحدة (1)</option>
                        <option value={2}>ساعتان (2)</option>
                        <option value={3}>ثلاث ساعات معتمدة (3)</option>
                        <option value={4}>أربع ساعات معتمدة (4)</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xxs font-semibold text-emerald-400">امتحان الميدترم (من 15)</label>
                      <input
                        type="number"
                        max={20}
                        min={0}
                        value={manualMidterm}
                        onChange={(e) => setManualMidterm(e.target.value)}
                        placeholder="مثال: 12"
                        className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 text-right font-mono text-left"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xxs font-semibold text-cyan-400">أعمال السنة والشفوي (من 25)</label>
                      <input
                        type="number"
                        max={30}
                        min={0}
                        value={manualSemesterWork}
                        onChange={(e) => setManualSemesterWork(e.target.value)}
                        placeholder="مثال: 22"
                        className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 text-right font-mono text-left"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xxs font-semibold text-purple-400">الامتحان العملي (اختياري)</label>
                      <input
                        type="number"
                        max={20}
                        min={0}
                        value={manualPractical}
                        onChange={(e) => setManualPractical(e.target.value)}
                        placeholder="مثال: 0"
                        className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 text-right font-mono text-left"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                    <div className="space-y-1">
                      <label className="block text-xxs font-semibold text-amber-400">الامتحان النهائي التحريري (من 60)</label>
                      <input
                        type="number"
                        max={60}
                        required
                        min={0}
                        value={manualFinal}
                        onChange={(e) => setManualFinal(e.target.value)}
                        placeholder="مثال: 52"
                        className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 text-right font-mono text-left"
                      />
                    </div>
                    
                    {/* Live preview breakdown */}
                    <div className="bg-[#09090C] border border-slate-850 p-3.5 rounded-xl text-xs flex items-center justify-between text-slate-300">
                      <div>
                        {(() => {
                          const total = Number(manualMidterm || 0) + Number(manualSemesterWork || 0) + Number(manualPractical || 0) + Number(manualFinal || 0);
                          const isC = gradingSystem === 'credit';
                          let letter = "F";
                          let gp = "0.00";
                          let app = "ضعيف / راسب";
                          if (isC) {
                            if (total >= 90) { letter = "A"; gp = "4.00"; app = "امتياز"; }
                            else if (total >= 85) { letter = "A-"; gp = "3.70"; app = "امتياز"; }
                            else if (total >= 80) { letter = "B+"; gp = "3.30"; app = "جيد جداً"; }
                            else if (total >= 75) { letter = "B"; gp = "3.00"; app = "جيد جداً"; }
                            else if (total >= 70) { letter = "C+"; gp = "2.70"; app = "جيد"; }
                            else if (total >= 65) { letter = "C"; gp = "2.40"; app = "جيد"; }
                            else if (total >= 60) { letter = "D+"; gp = "2.00"; app = "مقبول"; }
                            else if (total >= 50) { letter = "D"; gp = "1.50"; app = "مقبول"; }
                          } else {
                            if (total >= 85) { letter = "امتياز"; gp = "4.0"; app = "امتياز"; }
                            else if (total >= 75) { letter = "جيد جداً"; gp = "3.5"; app = "جيد جداً"; }
                            else if (total >= 65) { letter = "جيد"; gp = "2.5"; app = "جيد"; }
                            else if (total >= 50) { letter = "مقبول"; gp = "1.5"; app = "مقبول"; }
                          }
                          return (
                            <div className="flex gap-4 items-center font-bold">
                              <span className="text-white text-md font-black">{total} / 100</span>
                              <span className="text-[10px] text-slate-500">مجموع افتراضي:</span>
                              <span className="text-emerald-400 font-mono text-sm">GPA {gp} ({letter})</span>
                            </div>
                          );
                        })()}
                      </div>
                      <span className="text-xxs text-slate-500">معاينة التقييم الحية:</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end pt-2">
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full md:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-emerald-950/25"
                    >
                      {isProcessing ? "جاري الحساب والرصد والاعتماد..." : "احسب النتيجة وانشر كشف الطالب فوراً 🚀"}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Parse output listing */}
            {parsedGrades.length > 0 && (
              <div className="bg-[#111114] p-6 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-bold">
                    معروضة للمراجعة قبل رصدها للأبد
                  </span>
                  <h3 className="text-sm font-bold text-white flex items-center gap-1.5 matches-title">
                    <span>نتائج فك التشفير والتوزيع التلقائي ({parsedGrades.length} طلاب)</span>
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                  </h3>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-500">
                        <th className="py-2 px-3">الرقم الأكاديمي</th>
                        <th className="py-2 px-3">اسم الطالب بالمجال</th>
                        <th className="py-2 px-3">أعمال السنة</th>
                        <th className="py-2 px-3">التحريري</th>
                        <th className="py-2 px-3">المجموع</th>
                        <th className="py-2 px-3">تقدير التقييم</th>
                        <th className="py-2 px-3 font-mono">GPA</th>
                        <th className="py-2 px-3">عمل مسبق</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {parsedGrades.map((st, i) => (
                        <tr key={i} className="text-slate-200 hover:bg-slate-800/10">
                          <td className="py-2 px-3 font-mono text-slate-400">{st.studentId}</td>
                          <td className="py-2 px-3 font-bold">{st.studentName}</td>
                          <td className="py-2 px-3 text-slate-400">{st.midtermScore + st.practicalScore + st.semesterWork}</td>
                          <td className="py-2 px-3 text-slate-400">{st.finalScore}</td>
                          <td className="py-2 px-3 font-bold text-emerald-400">{st.total} / 100</td>
                          <td className="py-2 px-3">
                            <span className="bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded font-bold text-[10px]">
                              {st.grade}
                            </span>
                          </td>
                          <td className="py-2 px-3 font-mono text-emerald-400">{st.gpa}</td>
                          <td className="py-2 px-3 text-emerald-500 flex items-center gap-1">
                            <Check className="h-3.5 w-3.5" />
                            <span>رُصدت بنجاح</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => {
                      alert('تم ترحيل واعتماد النتائج بنجاح! يمكن للطلاب المشمولين مراجعة درجاتهم فوراً عند تسجيل الدخول.');
                      setParsedGrades([]);
                    }}
                    className="px-6 py-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs rounded-lg transition"
                  >
                    اعتماد وإرسال الكشوفات النهائية
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

        {/* VIEW 3: QUIZ MAKER */}
        {activeSubTab === 'quizzes' && (
          <div className="space-y-6">
            
            <div id="quiz_maker_panel" className="bg-[#111114] p-6 rounded-2xl border border-slate-800 space-y-6">
              
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-md font-bold text-white flex items-center justify-end gap-2">
                  <span>منشئ ومعد الامتحانات الإلكترونية للمقرر</span>
                  <Edit3 className="h-5 w-5 text-emerald-500" />
                </h3>
                <p className="text-[11px] text-slate-400 mt-1">أنشئ اختبارات قصيرة أو واجبات تفاعلية، وانشرها ليقوم الطلاب بحلها مع رصد وتصحيح تلقائي فوري!</p>
              </div>

              {/* Quiz details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="block text-xxs font-semibold text-slate-300">اسم المادة</label>
                  {faculty.courses && faculty.courses.length > 0 ? (
                    <select
                      value={quizSubject}
                      onChange={(e) => setQuizSubject(e.target.value)}
                      className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 text-right cursor-pointer"
                    >
                      {faculty.courses.map((course: string, idx: number) => (
                        <option key={idx} value={course}>{course}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={quizSubject}
                      onChange={(e) => setQuizSubject(e.target.value)}
                      className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2 text-xs text-white"
                    />
                  )}
                </div>
                <div className="space-y-1">
                  <label className="block text-xxs font-semibold text-slate-300">كود المادة</label>
                  <input
                    type="text"
                    value={quizCode}
                    onChange={(e) => setQuizCode(e.target.value)}
                    className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2 text-xs text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xxs font-semibold text-slate-300">عنوان المحاضرة أو الاختبار</label>
                  <input
                    type="text"
                    value={quizLecture}
                    onChange={(e) => setQuizLecture(e.target.value)}
                    placeholder="مثال: اختبار الفاينل لمجمع المدرجات"
                    className="w-full bg-[#070709] border border-slate-800 rounded-xl px-4 py-2 text-xs text-white text-right"
                  />
                </div>
              </div>

              {/* Main Quiz draft questions list */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-white flex items-center justify-end gap-1.5">
                  <span>أسئلة ومحاور الاختبار المسجلة لغاية الآن ({quizQuestions.length})</span>
                  <ClipboardList className="h-4 w-4" />
                </h4>

                {quizQuestions.length === 0 ? (
                  <div className="text-center py-6 text-slate-500 text-xs border border-slate-850 rounded-xl bg-[#0B0B0C]">
                    لا توجد أسئلة مدرجة في هذا الاختبار بعد. يرجى كتابة السؤال بالأسفل وإضافته بنجاح.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {quizQuestions.map((q, idx) => (
                      <div key={idx} className="p-4 bg-[#0A0A0C] border border-slate-800 rounded-xl space-y-2 relative text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteQBuilder(idx)}
                          className="absolute left-3 top-3 text-red-500 hover:text-red-400"
                        >
                          <Trash className="h-4 w-4" />
                        </button>
                        <div className="text-xs font-bold text-white font-sans flex items-center gap-2 justify-end">
                          <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full font-bold">
                            {q.type === 'mcq' ? 'اختيار من متعدد' : q.type === 'true_false' ? 'صح خطأ' : 'سؤال مقالي'}
                          </span>
                          <span>سؤال {idx + 1}: {q.questionText}</span>
                        </div>
                        {q.type === 'mcq' && q.options && (
                          <div className="grid grid-cols-2 gap-2 mt-2">
                            {q.options.map((opt, oIdx) => (
                              <div key={oIdx} className="p-2 bg-slate-900 border border-slate-850 rounded text-xxs text-slate-400">
                                {oIdx + 1}) {opt}
                              </div>
                            ))}
                          </div>
                        )}
                        <div className="text-[11px] text-emerald-400 mt-1 pl-4">
                          الإجابة النموذجية وصيغة التوثيق: <span className="font-bold underline text-white">{q.correctAnswer}</span>
                        </div>
                        {q.explanation && (
                          <div className="text-[10px] text-slate-500 mt-1 pl-4">
                            التبرير والتصحيح المقترن: {q.explanation}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Add Question Card Form */}
              <div className="p-5 bg-[#09090B] border border-slate-800 rounded-2xl space-y-4">
                <h4 className="text-xs font-bold text-blue-400 flex items-center justify-end gap-1.5 border-b border-slate-850 pb-2">
                  <span>أضف سؤالاً جديداً ومخصصاً للورقة</span>
                  <Plus className="h-4 w-4" />
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2 space-y-1">
                    <label className="block text-xxs font-semibold text-slate-300">نص السؤال الأكاديمي</label>
                    <input
                      type="text"
                      value={qText}
                      onChange={(e) => setQText(e.target.value)}
                      placeholder="اكتب السؤال باللغة العربية"
                      className="w-full bg-[#111114] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xxs font-semibold text-slate-300">نوع السؤال بالتصحيح</label>
                    <select
                      value={qType}
                      onChange={(e) => setQType(e.target.value as any)}
                      className="w-full bg-[#111114] border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white text-right cursor-pointer"
                    >
                      <option value="mcq">اختيار من متعدد (MCQ)</option>
                      <option value="true_false">صح أو خطأ (True / False)</option>
                      <option value="essay">سؤال مقالي تفصيلي (Essay)</option>
                    </select>
                  </div>
                </div>

                {qType === 'mcq' && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="space-y-1">
                      <label className="block text-[10px] text-slate-400">الاختيار أ</label>
                      <input
                        type="text"
                        value={qOptA}
                        onChange={(e) => setQOptA(e.target.value)}
                        placeholder="اختيار أ"
                        className="w-full bg-[#111114] border border-slate-850 rounded-lg px-3 py-1.5 text-xxs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] text-slate-400">الاختيار ب</label>
                      <input
                        type="text"
                        value={qOptB}
                        onChange={(e) => setQOptB(e.target.value)}
                        placeholder="اختيار ب"
                        className="w-full bg-[#111114] border border-slate-850 rounded-lg px-3 py-1.5 text-xxs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] text-slate-400">الاختيار ج</label>
                      <input
                        type="text"
                        value={qOptC}
                        onChange={(e) => setQOptC(e.target.value)}
                        placeholder="اختيار ج"
                        className="w-full bg-[#111114] border border-slate-850 rounded-lg px-3 py-1.5 text-xxs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] text-slate-400">الاختيار د</label>
                      <input
                        type="text"
                        value={qOptD}
                        onChange={(e) => setQOptD(e.target.value)}
                        placeholder="اختيار د"
                        className="w-full bg-[#111114] border border-slate-850 rounded-lg px-3 py-1.5 text-xxs text-white"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xxs font-semibold text-slate-300">الإجابة الصحيحة (النموذجية)</label>
                    <input
                      type="text"
                      value={qAns}
                      onChange={(e) => setQAns(e.target.value)}
                      placeholder={qType === 'true_false' ? "صح أو خطأ بالدقة" : "اكتب الإجابة المفصلة المطابقة"}
                      className="w-full bg-[#111114] border border-slate-800 rounded-xl px-4 py-2 text-xs text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xxs font-semibold text-slate-300">تفسير وتوضيح نموذج الإجابة</label>
                    <input
                      type="text"
                      value={qExpl}
                      onChange={(e) => setQExpl(e.target.value)}
                      placeholder="اختياري: اشرح لماذا هذه الإجابة مفبركة"
                      className="w-full bg-[#111114] border border-slate-800 rounded-xl px-4 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={handleAddQuestion}
                    className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xxs rounded-lg transition"
                  >
                    إضافة السؤال للمسودة
                  </button>
                </div>
              </div>

              {/* Publish quiz action */}
              <div className="flex items-center justify-between border-t border-slate-800 pt-5">
                <span className="text-xxs text-slate-500">
                  بمجرد النشر، سيتم تعميمه في حسابات جميع طلاب كليتك المسجلين على السيرفر
                </span>
                <button
                  onClick={handlePublishQuiz}
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition cursor-pointer"
                >
                  نشر وتوزيع الاختبار في لوحة الطلاب
                </button>
              </div>

            </div>

            {/* List of published exams */}
            <div className="bg-[#111114] p-6 rounded-2xl border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center justify-end gap-2 border-b border-slate-850 pb-3">
                <span>الاختبارات والواجبات المنشورة سابقاً ({publishedQuizzes.length})</span>
                <BookOpen className="h-4 w-4 text-emerald-400" />
              </h3>

              {publishedQuizzes.length === 0 ? (
                <div className="text-center py-6 text-slate-500 text-xs">
                  لا توجد اختبارات منشورة لغاية الآن. استخدم محرر المسودة أعلاه لإثراء لوحة طالبك!
                </div>
              ) : (
                <div className="space-y-3">
                  {publishedQuizzes.map((quiz, i) => (
                    <div key={quiz.id} className="p-4 bg-slate-900/60 border border-slate-850 rounded-xl flex items-center justify-between gap-4">
                      <button
                        onClick={() => handleDeletePublishedQuiz(quiz.id)}
                        className="p-1.5 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-lg transition"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <div className="text-right flex-1">
                        <div className="font-bold text-xs text-white">{quiz.lectureName}</div>
                        <div className="text-[10px] text-slate-400 mt-1">
                          المقرر: {quiz.subjectName} ({quiz.subjectCode}) | تاريخ النشر: {new Date(quiz.publishedAt).toLocaleDateString()}
                        </div>
                        <div className="text-[9px] text-emerald-400 mt-0.5">
                          عدد الأسئلة الكلية: ({quiz.questions.length}) سؤالاً فعالاً بالتصحيح التلقائي.
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

      </div>

    </div>
  );
}

// =========================================================================
// SUB-COMPONENT: FacultyAttendanceManager (Section Attendance Register)
// =========================================================================
function FacultyAttendanceManager({ faculty }: { faculty: Student }) {
  const [attendanceRecords, setAttendanceRecords] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('EDUMIND_STUDENT_ATTENDANCE');
      if (saved) return JSON.parse(saved);
    } catch (e) { console.error(e); }
    return []; // defaults will be initialized by student dashboard anyway
  });

  const [selectedSubject, setSelectedSubject] = useState(() => {
    return faculty.courses && faculty.courses.length > 0
      ? faculty.courses[0]
      : 'هندسة البرمجيات';
  });
  const [attendanceSuccessMsg, setAttendanceSuccessMsg] = useState<string | null>(null);

  // Sync state with local storage
  const saveRecords = (updated: any[]) => {
    setAttendanceRecords(updated);
    localStorage.setItem('EDUMIND_STUDENT_ATTENDANCE', JSON.stringify(updated));
    setAttendanceSuccessMsg('تم حفظ الحضور والغياب بنجاح ونقله فوراً لصفحة الطالب لمطابقة لوائح المجلس الأعلى للجامعات! 💾');
    setTimeout(() => setAttendanceSuccessMsg(null), 4000);
  };

  const handleToggleAttendance = (studentName: string, status: 'حاضر' | 'غائب') => {
    const today = new Date().toISOString().split('T')[0];
    
    // Find the record for the selected subject
    const updated = attendanceRecords.map(rec => {
      if (rec.subject === selectedSubject) {
        // Simple mock trigger: we will append a new lecture attendance date
        const newHistory = [...rec.history, { date: today, status }];
        const attended = newHistory.filter(h => h.status === 'حاضر').length;
        const absent = newHistory.filter(h => h.status === 'غائب').length;
        const totalLectures = newHistory.length;

        return {
          ...rec,
          totalLectures,
          attended,
          absent,
          history: newHistory
        };
      }
      return rec;
    });

    saveRecords(updated);
  };

  const handleResetSubjectAttendance = () => {
    const updated = attendanceRecords.map(rec => {
      if (rec.subject === selectedSubject) {
        return {
          ...rec,
          totalLectures: 10,
          attended: 10,
          absent: 0,
          history: Array.from({ length: 10 }).map((_, i) => ({
            date: `2026-02-${15 + i}`,
            status: 'حاضر'
          }))
        };
      }
      return rec;
    });
    saveRecords(updated);
  };

  const activeRecord = attendanceRecords.find(r => r.subject === selectedSubject);

  return (
    <div className="space-y-6 text-right animate-fade-in" dir="rtl">
      
      {/* Visual Welcome Shield */}
      <div className="bg-[#14141A] p-6 rounded-3xl border border-slate-850 space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-3">
          <div>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/10 px-3 py-1 rounded-full font-bold">
              معايير ميثاق الجودة والحفاظ على نسب المشاركة والمواطنة 📋
            </span>
            <h3 className="text-base font-black text-white mt-1.5">منصة رصد الغياب والحضور الرسمي للطلاب لعام 2026 م</h3>
          </div>
          <span className="text-xxs text-slate-500 font-mono">Egyptian higher education administrative standard</span>
        </div>
        <p className="text-xxs text-slate-400 leading-relaxed font-sans">
          بصفتك دكتور المادة أو مدرس السكشن المعتمد بالكلية، تمكنك هذه الواجهة من تثبيت ومراجعة جداول غياب الطلاب الأسبوعية، ورصد "الحرمان الأكاديمي" لضمان صعود ومطابقة التقارير مع مستودعات <b>النظام الأكاديمي الموحد للكلية</b> بالدورات الرسمية للوزارة.
        </p>
      </div>

      {attendanceSuccessMsg && (
        <div className="p-4 bg-emerald-950/25 border border-emerald-500/30 text-emerald-400 rounded-2xl text-xs font-bold animate-pulse text-right">
          {attendanceSuccessMsg}
        </div>
      )}

      {/* Main Panel grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* controller subject selector list on the right */}
        <div className="bg-[#14141A] p-5 rounded-3xl border border-slate-850 space-y-4">
          <h4 className="text-xs font-black text-white border-b border-slate-800 pb-2">اختر المقرر الدراسي الجاري رصده:</h4>
          <div className="space-y-2">
            {(faculty.courses && faculty.courses.length > 0 ? faculty.courses : ['هندسة البرمجيات', 'نظم قواعد البيانات', 'شبكات الحاسب', 'الذكاء الاصطناعي']).map((subj) => (
              <button
                key={subj}
                onClick={() => setSelectedSubject(subj)}
                className={`w-full p-4.5 rounded-2xl border text-right transition cursor-pointer flex justify-between items-center ${
                  selectedSubject === subj
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 font-extrabold'
                    : 'bg-[#0D0D10] border-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                }`}
              >
                <div className="text-left font-mono text-[10px] text-slate-500">
                  {attendanceRecords.find(r => r.subject === subj)?.history.length || 0} محاضرات
                </div>
                <span>{subj}</span>
              </button>
            ))}
          </div>

          <div className="bg-slate-900/40 p-3.5 rounded-2xl border border-slate-850/60 text-right space-y-1.5 mt-4">
            <span className="text-xxs text-slate-500 block font-bold">بوابة إدارة العقوبات (حظر الحرمان):</span>
            <p className="text-[10px] text-slate-405 leading-relaxed">
              إذا بلغت نسبة غياب الطالب في لوحة التحكم الخاصة به أكثر من 25%، سيقوم النظام تلقائياً بوضع علامة "الحظر لإنذار الحرمان الأكاديمي" ومنع تصدير أوراق الإجابة له.
            </p>
          </div>
        </div>

        {/* Student list grid table and active roster control on the left */}
        <div className="lg:col-span-2 bg-[#14141A] p-6 rounded-3xl border border-slate-850 space-y-5">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <button
              onClick={handleResetSubjectAttendance}
              className="px-2.5 py-1.5 bg-red-650 hover:bg-red-600 text-slate-200 hover:text-white rounded-xl text-xxs font-bold transition cursor-pointer"
            >
              إعادة تصفير وتصفيف حضور المحاضرات بالكامل
            </button>
            <h4 className="text-sm font-black text-white">كشف الطلاب المقيدين بمقرر <span className="text-emerald-400 font-black">"{selectedSubject}"</span></h4>
          </div>

          {!activeRecord ? (
            <div className="text-center py-10 text-slate-505 text-xs">
              لم نتمكن من العثور على سجلات attendance فعالة لمقرر "{selectedSubject}". يرجى فتح حساب الطالب من علامة تصفح أخرى أولاً لبدء المحاكاة بالتزامن.
            </div>
          ) : (
            <div className="space-y-4">
              
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="border-b border-slate-850 text-slate-405 text-xxs font-bold">
                      <th className="py-2 px-4 text-center">رصد حضور معجل لليوم</th>
                      <th className="py-2 px-2 text-center">غياب / حضور تراكمي</th>
                      <th className="py-2 px-2 text-center text-slate-400">النسبة</th>
                      <th className="py-2 px-4">رقم الطالب الفريد</th>
                      <th className="py-2 px-4">اسم الطالب المقيد باللجان</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850">
                    {[
                      { name: 'فتحي الكيلاني الخضري', id: '20309112', details: activeRecord },
                      { name: 'ميادة الشافعي البنا', id: '20309321', details: { ...activeRecord, attended: 10, absent: 0, totalLectures: 10 } },
                      { name: 'أحمد مصطفى عبد الهادي', id: '20309224', details: { ...activeRecord, attended: 6, absent: 4, totalLectures: 10 } }
                    ].map((row, idx) => {
                      const computedTotal = row.details.totalLectures;
                      const computedAttended = row.details.attended;
                      const computedAbsent = row.details.absent;
                      const attendanceRate = Math.round((computedAttended / computedTotal) * 100);
                      const isDangerGrad = attendanceRate < 75;

                      return (
                        <tr key={idx} className="hover:bg-slate-900/20 text-slate-200">
                          
                          <td className="py-3 text-center px-4 font-mono">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                onClick={() => handleToggleAttendance(row.name, 'حاضر')}
                                className="px-2 py-1 bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 rounded-lg text-xxs font-black hover:bg-emerald-600 hover:text-white transition cursor-pointer"
                              >
                                {row.name === 'فتحي الكيلاني الخضري' ? '+ إضافة حضور اليوم 👍' : 'حاضر'}
                              </button>
                              <button
                                onClick={() => handleToggleAttendance(row.name, 'غائب')}
                                className="px-2 py-1 bg-red-650/10 text-red-405 border border-red-500/20 rounded-lg text-xxs font-black hover:bg-red-600 hover:text-white transition cursor-pointer"
                              >
                                {row.name === 'فتحي الكيلاني الخضري' ? '+ إضافة غياب اليوم 👎' : 'غائب'}
                              </button>
                            </div>
                          </td>

                          <td className="py-3 text-center px-2 font-mono text-slate-300">
                            حضور: <b className="text-[#38bdf8]">{computedAttended}</b> | غياب: <b className="text-red-400">{computedAbsent}</b>
                          </td>

                          <td className="py-3 text-center px-2 font-mono">
                            <span className={`font-black ${isDangerGrad ? 'text-red-400' : 'text-emerald-400'}`}>
                              {attendanceRate}%
                            </span>
                            {isDangerGrad && (
                              <span className="text-[8px] bg-red-600/10 text-red-400 border border-red-500/10 px-1 py-0.25 rounded block mt-0.5">منذر بالحرمان ⚠️</span>
                            )}
                          </td>

                          <td className="py-3 px-4 font-mono text-slate-400 text-xxs">
                            {row.id}
                          </td>

                          <td className="py-3 px-4 font-bold text-xxs">
                            {row.name}
                          </td>

                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="p-4 bg-slate-900/60 rounded-2xl border border-slate-850 space-y-2 text-right mt-2 text-xxs">
                <span className="font-extrabold text-white block">طريقة رصد الحضور التفاعلي ومطابقته:</span>
                <p className="text-slate-450 leading-relaxed">
                  عند النقر على زر <b>"+ إضافة حضور اليوم"</b> أو <b>"+ إضافة غياب اليوم"</b> للطالب الرئيسي <b>فتحي الكيلاني الخضري</b>، يتم إلحاق تاريخ اليوم الجاري بسجل المحاضرات التراكمي وتدوينه فوراً. يمكنك رصد حضور إضافي للمحاكاة المتبادلة ورؤية التحديثات ترتفع بسجل حضور الطالب مباشرة!
                </p>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

