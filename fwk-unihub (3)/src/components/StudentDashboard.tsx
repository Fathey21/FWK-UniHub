/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, TrendingDown, Award, CheckCircle, AlertCircle, 
  Calendar, RotateCw, BookOpen, Sparkles, Trash2, Plus, BarChart2,
  BookMarked, HelpCircle, Activity, Lightbulb, FileDown, Bell, Users,
  Lock, Trophy
} from 'lucide-react';
import { motion } from 'motion/react';
import { getUniversitySystem } from '../data/egyptianUniversities';
import { getCollegeCurriculum } from '../data/curriculumData';
import { FileText, Check, X, ClipboardCheck, GraduationCap, ListTodo } from 'lucide-react';
import StudentTodoManager from './StudentTodoManager';

interface StudentDashboardProps {
  college: string;
  student?: any;
}

interface QuizAttempt {
  id: string;
  subject: string;
  lectureName: string;
  score: number;
  total: number;
  percentage: number;
  level: string; // 'standard' | 'deep_challenge'
  timestamp: string;
  academicYear?: string;
}

// Default computer science sample statistics for Fathy Al-Keilani (Empty for pristine user state)
const DEFAULT_ATTEMPTS: QuizAttempt[] = [];

const DoctorsMap: Record<string, string> = {
  'هندسة البرمجيات': 'أ.د. عاطف غنيم',
  'تحليل وتصميم الخوارزميات': 'أ.د. عاطف مظهر',
  'نظم قواعد البيانات': 'أ. د. أحمد يس و د. دعاء الرفاعي',
  'أمن المعلومات وبنيتها': 'أستاذ دكتور حاتم الألفي',
};
const TAsMap: Record<string, string> = {
  'هندسة البرمجيات': 'م. ياسمين الخولي',
  'تحليل وتصميم الخوارزميات': 'م. أحمد شرف',
  'نظم قواعد البيانات': 'م. رنا أبو شادي',
  'أمن المعلومات وبنيتها': 'م. عماد رشاد',
};

function getFacultyForSubject(subjectName: string) {
  const doctorsList = [
    'أ.د. عادل المتولي',
    'أ.د. مصطفى الباز',
    'أ.د. نجوى عبد الباري',
    'أ.د. أشرف الصاوي',
    'أ.د. محمد الشيمي',
    'أ.د. سميرة فهمي',
    'أ.د. خالد عبد السميع',
    'أ.د. هدى شعراوي',
    'أ.د. عمرو الدمرداش'
  ];
  const tasList = [
    'م. ياسمين الخولي',
    'م. أحمد شرف',
    'م. رنا أبو شادي',
    'م. عماد رشاد',
    'م. أحمد عبد الفتاح',
    'م. علاء المرصفي',
    'م. منى الشرقاوي',
    'م. ميادة حسن'
  ];
  let hash = 0;
  for (let i = 0; i < subjectName.length; i++) {
    hash += subjectName.charCodeAt(i);
  }
  const dr = DoctorsMap[subjectName] || doctorsList[hash % doctorsList.length];
  const ta = TAsMap[subjectName] || tasList[hash % tasList.length];
  return { dr, ta };
}

function generateCollegeSeedAttempts(collegeName: string, levelName: string): QuizAttempt[] {
  const normCollege = collegeName.toLowerCase();
  let targetLevelKey = 'الفرقة الثالثة';
  if (levelName.includes('الأولى')) targetLevelKey = 'الفرقة الأولى';
  else if (levelName.includes('الثانية')) targetLevelKey = 'الفرقة الثانية';
  else if (levelName.includes('الثالثة')) targetLevelKey = 'الفرقة الثالثة';
  else if (levelName.includes('الرابعة')) targetLevelKey = 'الفرقة الرابعة';

  const curr = getCollegeCurriculum(collegeName, 'عام');
  const levelData = curr[targetLevelKey as any] || curr['الفرقة الأولى'] || curr['الفرقة الثالثة'];
  const subjects = [
    ...(levelData?.term1 || []),
    ...(levelData?.term2 || [])
  ];

  if (subjects.length === 0) {
    return [];
  }

  const basePercs = [91, 88, 93, 85, 95, 82, 89];
  return subjects.map((subj, idx) => {
    const percentage = basePercs[idx % basePercs.length];
    const total = 100;
    const score = Math.round((percentage / 100) * total);
    return {
      id: `seed-attempt-${idx}-${Math.random().toString(36).substring(2, 5)}`,
      subject: subj.name,
      lectureName: 'تقييم الدوري الشامل وفحص نهاية الفصل الدراسي',
      score,
      total,
      percentage,
      level: percentage >= 80 ? 'standard' : 'deep_challenge',
      timestamp: new Date(Date.now() - (idx * 2 * 24 * 3600000)).toISOString(),
      academicYear: targetLevelKey
    };
  });
}

function generateDynamicAttendance(collegeName: string, levelName: string) {
  let targetLevelKey = 'الفرقة الثالثة';
  if (levelName.includes('الأولى')) targetLevelKey = 'الفرقة الأولى';
  else if (levelName.includes('الثانية')) targetLevelKey = 'الفرقة الثانية';
  else if (levelName.includes('الثالثة')) targetLevelKey = 'الفرقة الثالثة';
  else if (levelName.includes('الرابعة')) targetLevelKey = 'الفرقة الرابعة';

  const curr = getCollegeCurriculum(collegeName, 'عام');
  const levelData = curr[targetLevelKey as any] || curr['الفرقة الأولى'] || curr['الفرقة الثالثة'];
  const subjects = [
    ...(levelData?.term1 || []),
    ...(levelData?.term2 || [])
  ];

  if (subjects.length === 0) {
    return [
      { subject: 'هندسة البرمجيات', totalLectures: 10, attended: 9, absent: 1, history: [] },
      { subject: 'نظم قواعد البيانات', totalLectures: 10, attended: 8, absent: 2, history: [] },
      { subject: 'شبكات الحاسب', totalLectures: 10, attended: 7, absent: 3, history: [] },
      { subject: 'الذكاء الاصطناعي', totalLectures: 10, attended: 9, absent: 1, history: [] }
    ];
  }

  const attendanceRates = [9, 8, 10, 7, 9, 8];
  const absentRates = [1, 2, 0, 3, 1, 2];

  return subjects.slice(0, 4).map((subj, idx) => {
    const attended = attendanceRates[idx % attendanceRates.length];
    const absent = absentRates[idx % absentRates.length];
    const history: any[] = [];
    
    for (let l = 1; l <= 10; l++) {
      const isAbsent = (l === 5 && absent > 0) || (l === 8 && absent > 1) || (l === 2 && absent > 2);
      history.push({
        date: `2026-02-${14 + l}`,
        status: isAbsent ? 'غائب' : 'حاضر'
      });
    }

    return {
      subject: subj.name,
      totalLectures: 10,
      attended,
      absent,
      history
    };
  });
}

// Helper to calculate subject analysis
interface SubjectAnalysis {
  subject: string;
  attemptsCount: number;
  averagePercentage: number;
  levelInfo: 'excellent' | 'very_good' | 'needs_improvement';
  strongTopics: string[];
  weakTopics: string[];
  recommendation: string;
}

export default function StudentDashboard({ college, student }: StudentDashboardProps) {
  // Destructure college and university first
  const collegeParts = college?.split(' - ') || [];
  const collegeOnly = collegeParts[0] || 'كلية الحاسبات والمعلومات';
  const universityOnly = collegeParts[1] || 'جامعة المنصورة';

  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [hasLinked, setHasLinked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('EDUMIND_PORTAL_LINKED') === 'true';
    } catch {
      return false;
    }
  });
  const [selectedYearGroup, setSelectedYearGroup] = useState<string>('all');
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [evolutionSubject, setEvolutionSubject] = useState<string>('all');
  const [hoveredPointIndex, setHoveredPointIndex] = useState<number | null>(null);
  
  // Custom mock builder inputs
  const [mockSubject, setMockSubject] = useState('هندسة البرمجيات');
  const [mockScore, setMockScore] = useState(8);
  const [mockTotal, setMockTotal] = useState(10);
  const [mockLevel, setMockLevel] = useState('standard');
  const [showingMockBuilder, setShowingMockBuilder] = useState(false);

  // Ibn Al-Haytham integration states
  const [showingHeithamSync, setShowingHeithamSync] = useState(false);
  const [heithamText, setHeithamText] = useState('');
  const [heithamError, setHeithamError] = useState<string | null>(null);
  const [isParsingHeitham, setIsParsingHeitham] = useState(false);
  const [syncSuccessMsg, setSyncSuccessMsg] = useState<string | null>(null);

  // Classroom Feed States
  const [classroomFeed, setClassroomFeed] = useState<any[]>([]);
  const [isFeedLoading, setIsFeedLoading] = useState(false);
  const [selectedFeedPost, setSelectedFeedPost] = useState<any | null>(null);
  const [submittingQuizAnswer, setSubmittingQuizAnswer] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<'classroom' | 'analytics' | 'curriculum' | 'attendance' | 'todo'>('analytics');

  // Attendance tracking state
  const [attendanceRecords, setAttendanceRecords] = useState<any[]>([]);

  // Keep attendance synced from localStorage or computed dynamically
  useEffect(() => {
    try {
      const saved = localStorage.getItem('EDUMIND_STUDENT_ATTENDANCE');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.length > 0) {
          // If the first subject's name matches our current level, use it. Otherwise reset to match the new college!
          const curr = getCollegeCurriculum(collegeOnly, 'عام');
          const targetLevelKey = (student?.academyLevel || 'الفرقة الثالثة').includes('الأولى') ? 'الفرقة الأولى' 
                           : (student?.academyLevel || 'الفرقة الثالثة').includes('الثانية') ? 'الفرقة الثانية' 
                           : (student?.academyLevel || 'الفرقة الثالثة').includes('الثالثة') ? 'الفرقة الثالثة' 
                           : 'الفرقة الرابعة';
          const levelData = curr[targetLevelKey as any] || curr['الفرقة الأولى'];
          const firstCurriculumSubject = levelData?.term1?.[0]?.name;
          
          if (!firstCurriculumSubject || parsed.some((p: any) => p.subject === firstCurriculumSubject)) {
            setAttendanceRecords(parsed);
            return;
          }
        }
      }
    } catch (e) { console.error(e); }

    const dynamicAttendance = generateDynamicAttendance(collegeOnly, student?.academyLevel || 'السنة الثالثة');
    localStorage.setItem('EDUMIND_STUDENT_ATTENDANCE', JSON.stringify(dynamicAttendance));
    setAttendanceRecords(dynamicAttendance);
  }, [collegeOnly, student?.academyLevel]);

  // State to handle visual export loading element
  const [isExportingTranscript, setIsExportingTranscript] = useState(false);
  const [transcriptExportSuccess, setTranscriptExportSuccess] = useState(false);

  // Keep attendance synced from localStorage
  useEffect(() => {
    const handleStorageChange = () => {
      try {
        const saved = localStorage.getItem('EDUMIND_STUDENT_ATTENDANCE');
        if (saved) {
          setAttendanceRecords(JSON.parse(saved));
        } else {
          // Initialize default local storage values
          localStorage.setItem('EDUMIND_STUDENT_ATTENDANCE', JSON.stringify(attendanceRecords));
        }
      } catch (err) {
        console.warn('Sync failed:', err);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    const interval = setInterval(handleStorageChange, 2000);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  // Micro-AI Lecture Summarizer and Smart Quiz States inside Classroom
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summaryOutput, setSummaryOutput] = useState('');
  const [lectureQuiz, setLectureQuiz] = useState<any[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizScore, setQuizScore] = useState<number | null>(null);

  const fetchClassroomFeed = async () => {
    try {
      setIsFeedLoading(true);
      const res = await fetch('/api/classroom/feed');
      if (res.ok) {
        const result = await res.json();
        setClassroomFeed(result.data || []);
      }
    } catch (err) {
      console.warn("Failed to fetch classroom feed:", err);
    } finally {
      setIsFeedLoading(false);
    }
  };

  useEffect(() => {
    fetchClassroomFeed();
  }, []);

  // Get matching academic system for the university
  const systemInfo = getUniversitySystem(universityOnly, collegeOnly);

  const handleHeithamSync = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!heithamText.trim()) {
      setHeithamError('الرجاء لصق النص المنسوخ من البوابة قبل المزامنة.');
      return;
    }

    setIsParsingHeitham(true);
    setHeithamError(null);
    setSyncSuccessMsg(null);

    try {
      const response = await fetch('/api/gemini/parse-ibn-haytham', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ rawText: heithamText }),
      });

      const result = await response.json();

      if (!response.ok || result.status !== 'success') {
        throw new Error(result.error || 'عذراً، فشل تحليل البيانات الأكاديمية. يرجى التحقق من النص ولصقه بشكل صحيح.');
      }

      const parsedData = result.data;
      if (parsedData.attempts && parsedData.attempts.length > 0) {
        // Build new simulation array based on the official academic system subjects
        const importedAttempts: QuizAttempt[] = parsedData.attempts.map((item: any, idx: number) => ({
          id: item.id || `heitham-${idx}-${Math.random().toString(36).substring(2, 5)}`,
          subject: item.subject,
          lectureName: item.lectureName || `امتحان شامل مسجل بـ ${systemInfo.systemName.split('(')[0].trim()}`,
          score: typeof item.score === 'number' ? item.score : 80,
          total: typeof item.total === 'number' ? item.total : 100,
          percentage: typeof item.percentage === 'number' ? item.percentage : 80,
          level: item.level || 'standard',
          timestamp: item.timestamp || new Date().toISOString()
        }));

        localStorage.setItem('EDUMIND_QUIZ_ATTEMPTS', JSON.stringify(importedAttempts));
        localStorage.setItem('EDUMIND_PORTAL_LINKED', 'true');
        setAttempts(importedAttempts);
        setHasLinked(true);
        
        // Update user's name locally in current session if possible
        if (parsedData.studentName) {
          try {
            const usersStored = localStorage.getItem('EDUMIND_USERS');
            if (usersStored) {
              const users = JSON.parse(usersStored);
              if (users.length > 0) {
                users[0].name = parsedData.studentName;
                if (parsedData.college) {
                  users[0].college = parsedData.college;
                }
                localStorage.setItem('EDUMIND_USERS', JSON.stringify(users));
              }
            }
          } catch (storageErr) {
            console.warn('Could not update student storage details dynamically:', storageErr);
          }
        }

        let successMessage = `تمت المزامنة بنجاح! تم استخراج عدد (${importedAttempts.length}) مقررات دراسية حقيقية من النص بنجاح.`;
        if (parsedData.studentName) {
          successMessage += ` وتم تحديث اسم الطالب ليكون: [${parsedData.studentName}].`;
        }
        if (parsedData.gpa) {
          successMessage += ` المعدل التراكمي المكتشف: [${parsedData.gpa}].`;
        }

        setSyncSuccessMsg(successMessage);
        setHeithamText('');
      } else {
        throw new Error('لم يتم العثور على أي معلومات كافية للمواد والتقديرات في النص المنسوخ. يرجى التأكد من نسخ جدول بيان الدرجات كاملاً.');
      }
    } catch (err: any) {
      console.error(err);
      setHeithamError(err.message || `حدث خطأ غير متوقع أثناء الاتصال بخوادم المزامنة الذكية لـ ${systemInfo.systemName.split('(')[0].trim()}.`);
    } finally {
      setIsParsingHeitham(false);
    }
  };

  // Load stats from local Storage
  useEffect(() => {
    loadStats();
  }, [collegeOnly, student?.academyLevel]);

  const loadStats = () => {
    try {
      const stored = localStorage.getItem('EDUMIND_QUIZ_ATTEMPTS');
      if (stored && JSON.parse(stored).length > 0) {
        setAttempts(JSON.parse(stored));
      } else {
        const seeds = generateCollegeSeedAttempts(collegeOnly, student?.academyLevel || 'السنة الثالثة');
        localStorage.setItem('EDUMIND_QUIZ_ATTEMPTS', JSON.stringify(seeds));
        setAttempts(seeds);
      }
    } catch (e) {
      console.error(e);
      const seeds = generateCollegeSeedAttempts(collegeOnly, student?.academyLevel || 'السنة الثالثة');
      setAttempts(seeds);
    }
  };

  // Reset function
  const handleResetStats = () => {
    if (window.confirm('هل أنت متأكد من رغبتك في إعادة تهيئة الإحصائيات والعودة للبيانات الأكاديمية الافتراضية المخصصة لكليتك؟')) {
      const seeds = generateCollegeSeedAttempts(collegeOnly, student?.academyLevel || 'السنة الثالثة');
      localStorage.setItem('EDUMIND_QUIZ_ATTEMPTS', JSON.stringify(seeds));
      localStorage.removeItem('EDUMIND_PORTAL_LINKED');
      setAttempts(seeds);
      setHasLinked(false);
      setSelectedSubject(null);
    }
  };

  // Add mock attempt
  const handleAddMockAttempt = (e: React.FormEvent) => {
    e.preventDefault();
    const newAttempt: QuizAttempt = {
      id: Math.random().toString(36).substring(2, 9),
      subject: mockSubject,
      lectureName: `اختبار تجريبي مضاف في موضوع ${mockSubject}`,
      score: mockScore,
      total: mockTotal,
      percentage: Math.round((mockScore / mockTotal) * 100),
      level: mockLevel,
      timestamp: new Date().toISOString()
    };

    const updated = [newAttempt, ...attempts];
    localStorage.setItem('EDUMIND_QUIZ_ATTEMPTS', JSON.stringify(updated));
    setAttempts(updated);
    setShowingMockBuilder(false);
  };

  // Delete individual attempt
  const handleDeleteAttempt = (id: string) => {
    const updated = attempts.filter(a => a.id !== id);
    localStorage.setItem('EDUMIND_QUIZ_ATTEMPTS', JSON.stringify(updated));
    setAttempts(updated);
    if (selectedSubject) {
      // Refresh selected subject analysis state if needed
      const remainingForSubject = updated.filter(a => a.subject === selectedSubject);
      if (remainingForSubject.length === 0) {
        setSelectedSubject(null);
      }
    }
  };

  // Helper to determine subject academic year
  const getSubjectAcademicYear = (subject: string, defaultStudentYear?: string): string => {
    const s = subject.trim();
    if (s.includes('هندسة البرمجيات') || s.includes('شبكة') || s.includes('الشبكات') || s.includes('الذكاء الاصطناعي') || s.includes('الخوارزميات') || s.includes('المترجمات')) {
      return 'السنة الثالثة (الفرقة الثالثة)';
    }
    if (s.includes('نظم قواعد البيانات') || s.includes('برمجة هيكلية') || s.includes('هياكل البيانات') || s.includes('تنظيم حاسبات')) {
      return 'السنة الثانية (الفرقة الثانية)';
    }
    if (s.includes('مبادئ حاسب') || s.includes('فيزياء') || s.includes('رياضيات') || s.includes('تكنولوجيا') || s.includes('حقوق إنسان') || s.includes('تفكير نقدي')) {
      return 'السنة الأولى (الفرقة الأولى)';
    }
    if (s.includes('تخرج') || s.includes('أمن المعلومات') || s.includes('نظم موزعة') || s.includes('الحوسبة السحابية') || s.includes('نظم تشغيل')) {
      return 'السنة الرابعة (الفرقة الرابعة)';
    }
    return defaultStudentYear || 'السنة الثالثة (الفرقة الثالثة)';
  };

  // Filter attempts based on chosen year group (الفرقة الدراسية)
  const filteredAttempts = selectedYearGroup === 'all'
    ? attempts
    : attempts.filter(a => {
        const itemYear = a.academicYear || getSubjectAcademicYear(a.subject, student?.academyLevel);
        return itemYear === selectedYearGroup;
      });

  const mappedClassroomFeed = classroomFeed.map(post => {
    const norm = collegeOnly.toLowerCase();
    if (norm.includes('حاسب') || norm.includes('computer')) {
      return post;
    }

    const studentLevelNormalized = student?.academyLevel || 'السنة الثالثة';
    const levelKey = studentLevelNormalized.includes('الأولى') ? 'الفرقة الأولى' 
                     : studentLevelNormalized.includes('الثانية') ? 'الفرقة الثانية' 
                     : studentLevelNormalized.includes('الثالثة') ? 'الفرقة الثالثة' 
                     : 'الفرقة الرابعة';

    const curr = getCollegeCurriculum(collegeOnly, 'عام');
    const levelData = curr[levelKey as any] || curr['الفرقة الأولى'] || curr['الفرقة الثالثة'];
    const actualSubjects = [
      ...(levelData?.term1 || []),
      ...(levelData?.term2 || [])
    ];
    
    if (actualSubjects.length === 0) return post;
    
    let targetSubject = actualSubjects[0]?.name || 'المقرر التخصصي';
    const postSubj = post.subject || '';
    if (postSubj.includes('برمجيات') || postSubj.includes('Software')) {
      targetSubject = actualSubjects[0]?.name || targetSubject;
    } else if (postSubj.includes('خوارزميات') || postSubj.includes('Algorithms')) {
      targetSubject = actualSubjects[1]?.name || targetSubject;
    } else if (postSubj.includes('قواعد البيانات') || postSubj.includes('Database')) {
      targetSubject = actualSubjects[2]?.name || targetSubject;
    } else {
      targetSubject = actualSubjects[3]?.name || actualSubjects[0]?.name || targetSubject;
    }
    
    const { dr, ta } = getFacultyForSubject(targetSubject);
    let targetTitle = post.title;
    let targetContent = post.content;
    
    if (postSubj.includes('برمجيات') || postSubj.includes('Software')) {
      if (norm.includes('طب')) {
        targetTitle = post.title.replace(/هندسة البرمجيات|برمجيات/g, 'طب الباطنة الإكلينيكي').replace(/برامج|تطوير|أنظمة/g, 'أدوات التشخيص السريري');
        targetContent = post.content.replace(/البرمجيات|برمجيات/g, 'طب الباطنة').replace(/الأكواد|الشيفرة|الأنظمة|البرمجة/g, 'المهارات العلاجية');
      } else if (norm.includes('صيدل')) {
        targetTitle = post.title.replace(/هندسة البرمجيات|برمجيات/g, 'الصيدلانيات وتصميم الدواء').replace(/برامج|تطوير|أنظمة/g, 'الجرعات العلاجية');
        targetContent = post.content.replace(/البرمجيات|برمجيات/g, 'علم الصيدلانيات').replace(/الأكواد|الشيفرة|الأنظمة|البرمجة/g, 'المستحضرات الطبية');
      } else if (norm.includes('تجار') || norm.includes('إدار') || norm.includes('commerce') || norm.includes('business')) {
        targetTitle = post.title.replace(/هندسة البرمجيات|برمجيات/g, 'المحاسبة الإدارية والمالية').replace(/برامج|تطوير|أنظمة/g, 'الموازنات التقديرية');
        targetContent = post.content.replace(/البرمجيات|برمجيات/g, 'المحاسبة والتحليل المالي').replace(/الأكواد|الشيفرة|الأنظمة|البرمجة/g, 'التقارير المحاسبية');
      }
    } else if (postSubj.includes('خوارزميات') || postSubj.includes('Algorithms')) {
      if (norm.includes('طب')) {
        targetTitle = post.title.replace(/الخوارزميات|خوارزميات/g, 'علم التشريح الآدمي العام').replace(/هياكل|تعقيد/g, 'أنسجة وأقسام الجسم');
        targetContent = post.content.replace(/الخوارزميات|خوارزميات/g, 'التشريح والتحليل السريري').replace(/الأكواد|الرسومات/g, 'خرائط العضلات والأعصاب');
      } else if (norm.includes('صيدل')) {
        targetTitle = post.title.replace(/الخوارزميات|خوارزميات/g, 'الكيمياء العضوية الصيدلية').replace(/هياكل|تعقيد/g, 'التفاعلات والروابط الهيكلية');
        targetContent = post.content.replace(/الخوارزميات|خوارزميات/g, 'الكيمياء العضوية المتقدمة').replace(/الأكواد|الرسومات/g, 'تحليلات المعايرة');
      } else if (norm.includes('تجار') || norm.includes('إدار') || norm.includes('commerce') || norm.includes('business')) {
        targetTitle = post.title.replace(/الخوارزميات|خوارزميات/g, 'مبادئ الاقتصاد والسياسات المالية').replace(/هياكل|تعقيد/g, 'الأسواق ومعدلات التضخم');
        targetContent = post.content.replace(/الخوارزميات|خوارزميات/g, 'مبادئ الاقتصاد الكلي').replace(/الأكواد|الرسومات/g, 'المعاملات والتوازنات المالية');
      }
    }

    return {
      ...post,
      subject: targetSubject,
      author: post.role === 'doctor' ? dr : ta,
      title: targetTitle,
      content: targetContent
    };
  });

  // Aggregate stats
  const totalAttempts = filteredAttempts.length;
  const avgPercentage = totalAttempts > 0 
    ? Math.round(filteredAttempts.reduce((sum, a) => sum + a.percentage, 0) / totalAttempts)
    : 0;
  
  const subjectsMap = new Map<string, QuizAttempt[]>();
  filteredAttempts.forEach(a => {
    const arr = subjectsMap.get(a.subject) || [];
    arr.push(a);
    subjectsMap.set(a.subject, arr);
  });

  const processedSubjects: SubjectAnalysis[] = Array.from(subjectsMap.entries()).map(([subj, subjAttempts]) => {
    const avg = Math.round(subjAttempts.reduce((sum, a) => sum + a.percentage, 0) / subjAttempts.length);
    let levelInfo: 'excellent' | 'very_good' | 'needs_improvement' = 'needs_improvement';
    if (avg >= 85) levelInfo = 'excellent';
    else if (avg >= 65) levelInfo = 'very_good';

    let strongTopics: string[] = [];
    let weakTopics: string[] = [];
    let recommendation = '';

    // Create tailored strengths and weaknesses based on course material
    if (subj === 'الذكاء الاصطناعي') {
      strongTopics = avg >= 70 ? ['خوارزميات البحث الذاتي (Heuristics)', 'المنطق الرياضي في حل المشكلات'] : ['المصطلحات العامة'];
      weakTopics = avg < 85 ? ['طرق البحث بالعمق الأقصى (DFS) وتفادي الحلقات اللانهائية', 'فهم الفضاء الإحصائي للمعادلات'] : ['فهم تقنيات التعلّم الفائقة'];
      recommendation = avg < 75 
        ? 'يرجى مراجعة محاضرة خوارزميات البحث وتطبيقاتها عملياً، والتركيز على حل تمارين اختبارات الأعمى.' 
        : 'أداء متميز في الذكاء الاصطناعي! يمكنك الانتقال لحل اختبارات "الفهم العميق" لتعزيز تأصيلك البرمجي.';
    } else if (subj === 'نظم قواعد البيانات') {
      strongTopics = avg >= 75 ? ['التطبيع وحذف التكرار (3NF)', 'صياغة المفاتيح الأساسية والخارجية'] : ['بناء الجداول الأساسية'];
      weakTopics = avg < 85 ? ['الجبر العلائقي ومخططات الكيانات (ERD)', 'تحسين سرعة الاستعلامات الفرعية 복잡'] : ['مفاهيم اتساق العمليات Transaction ACID'];
      recommendation = avg < 75 
        ? 'ننصحك بمراجعة قوانين الجبر العلائقي والتكرار الرياضي، وحل المزيد من تمارين الفهرسة والاستعلام المقارن.' 
        : 'رائع جداً! مهاراتك في التطبيع وتصميم الجداول ممتازة ومثالية لمشاريع التخرج.';
    } else if (subj === 'هندسة البرمجيات') {
      strongTopics = avg >= 70 ? ['فهم الفروقات في نماذج التطوير Agile vs Waterfall', 'متطلبات النظم الوظيفية'] : ['توثيق النظم'];
      weakTopics = avg < 85 ? ['تطوير وتحليل حالات الاستخدام (Use Cases)', 'نمذجة سلوك برمجيات الكلية'] : ['مستويات جودة الفحص والشيفرة'];
      recommendation = avg < 75 
        ? 'راجع جيداً معايير هندسة البرمجيات ومخططات حالات الاستخدام، تدرب بدمج مفاهيم Agile مع تصميم الأنظمة.' 
        : 'قواعد هندسة البرمجيات والمقاييس الأجايل واضحة ومستوعبة لديك بالكامل.';
    } else if (subj === 'شبكات الحاسب') {
      strongTopics = avg >= 70 ? ['نموذج OSI للطبقات السبعة', 'مفاهيم نقل البيانات الأساسية'] : ['التعرف على كابلات التوصيل'];
      weakTopics = avg < 85 ? ['بروتوكول TCP/IP ومصافحة السلام الثلاثية (Three-way Handshake)', 'عنونة الشبكات الفرعية (IP Subnetting)'] : ['بروتوكولات التوجيه الديناميكية OSPF'];
      recommendation = avg < 70 
        ? 'عنونة الشبكات الفرعية (IP Subnetting) تحتاج منك لمراجعة رياضية ومحاكاة عملية عاجلة قبل الاختبار.' 
        : 'أداء رائع ومبشر بالخير! احرص على مراجعة بروتوكولات التوجيه للتفوق الكامل.';
    } else {
      strongTopics = avg >= 75 ? ['الحفظ والاستيعاب العام للمصطلحات', 'حل الأجوبة الاختيارية السريعة'] : ['تخمين الحلول المباشرة'];
      weakTopics = avg < 85 ? ['تحليل البراهين والخطوات المفصلة تفادياً لنقص الدرجات', 'إجابة الأسئلة المقالية الدقيقة'] : ['فهم الحالات الدراسية النادرة'];
      recommendation = 'استمر في استخدام مُلخّص المحاضرات ومولد الأسئلة لجمع الأنماط المتكررة في امتحانات السنوات السابقة.';
    }

    return {
      subject: subj,
      attemptsCount: subjAttempts.length,
      averagePercentage: avg,
      levelInfo,
      strongTopics,
      weakTopics,
      recommendation
    };
  });

  // Calculate top weakness subject
  const weakestSubjectObj = processedSubjects.length > 0 
    ? [...processedSubjects].sort((a, b) => a.averagePercentage - b.averagePercentage)[0]
    : null;

  // Real-time cGPA, premium quality point weighting, and standing classification engine
  const courseGPADetails = processedSubjects.map((sub) => {
    const pct = sub.averagePercentage;
    let gp = 0.0;
    let gradeLetter = "F";
    let arabAppreciation = "ضعيف جداً";
    
    if (pct >= 90) { gp = 4.0; gradeLetter = "A"; arabAppreciation = "امتياز مرتفع"; }
    else if (pct >= 85) { gp = 3.7; gradeLetter = "A-"; arabAppreciation = "امتياز"; }
    else if (pct >= 80) { gp = 3.3; gradeLetter = "B+"; arabAppreciation = "جيد جداً مرتفع"; }
    else if (pct >= 75) { gp = 3.0; gradeLetter = "B"; arabAppreciation = "جيد جداً"; }
    else if (pct >= 70) { gp = 2.7; gradeLetter = "C+"; arabAppreciation = "جيد مرتفع"; }
    else if (pct >= 65) { gp = 2.4; gradeLetter = "C"; arabAppreciation = "جيد"; }
    else if (pct >= 60) { gp = 2.0; gradeLetter = "D+"; arabAppreciation = "مقبول مرتفع"; }
    else if (pct >= 50) { gp = 1.5; gradeLetter = "D"; arabAppreciation = "مقبول"; }
    else { gp = 0.0; gradeLetter = "F"; arabAppreciation = "راسب"; }

    let ch = 3;
    if (sub.subject.includes("برمجة") || sub.subject.includes("هياكل") || sub.subject.includes("ذكاء")) ch = 4;
    else if (sub.subject.includes("إنساني") || sub.subject.includes("تسويق")) ch = 2;

    const qp = gp * ch;
    return { subject: sub.subject, gp, qp, ch, gradeLetter, arabAppreciation, pct };
  });

  const totalRegisteredCreditHours = courseGPADetails.reduce((sum, c) => sum + c.ch, 0);
  const totalQualityPoints = courseGPADetails.reduce((sum, c) => sum + c.qp, 0);
  const calculatedCGPA = totalRegisteredCreditHours > 0 
    ? Number((totalQualityPoints / totalRegisteredCreditHours).toFixed(2))
    : 3.42;

  let overallAppreciation = "ممتاز مع مرتبة الشرف";
  if (calculatedCGPA >= 3.6) overallAppreciation = "امتياز مع مرتبة الشرف ✨";
  else if (calculatedCGPA >= 3.4) overallAppreciation = "امتياز 🌟";
  else if (calculatedCGPA >= 3.0) overallAppreciation = "جيد جداً مرتفع 🚀";
  else if (calculatedCGPA >= 2.8) overallAppreciation = "جيد جداً 📚";
  else if (calculatedCGPA >= 2.4) overallAppreciation = "جيد 👍";
  else if (calculatedCGPA >= 2.0) overallAppreciation = "مقبول 🔎";
  else overallAppreciation = "ضعيف جداً ⚠️";

  // Active analysis for selected subject or the weakest one by default
  const activeAnalysis = selectedSubject 
    ? processedSubjects.find(s => s.subject === selectedSubject) 
    : (weakestSubjectObj || null);

  // Subject options in CS college
  const predefinedSubjects = [
    'الذكاء الاصطناعي',
    'نظم قواعد البيانات',
    'هندسة البرمجيات',
    'شبكات الحاسب',
    'تصميم الخوارزميات',
    'أمن المعلومات وبنيتها'
  ];

  // Prepare data for Recharts Line Chart
  const getLineChartData = () => {
    // Sort attempts chronologically (oldest to newest)
    const sorted = [...filteredAttempts].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    
    // Filter by subject if not 'all'
    const filtered = evolutionSubject === 'all' 
      ? sorted 
      : sorted.filter(a => a.subject === evolutionSubject);

    return filtered.map((attempt, index) => {
      const dateObj = new Date(attempt.timestamp);
      const formattedDate = dateObj.toLocaleDateString('ar-EG', { month: 'numeric', day: 'numeric' });
      return {
        pointKey: index + 1,
        name: `اختبار ${index + 1}`,
        التاريخ: formattedDate,
        النسبة: attempt.percentage,
        الدرجة: `${attempt.score}/${attempt.total}`,
        المادة: attempt.subject,
        المحاضرة: attempt.lectureName.length > 25 ? attempt.lectureName.slice(0, 25) + '...' : attempt.lectureName
      };
    });
  };

  const lineChartData = getLineChartData();

  // Custom SVG coordinates calculations for responsive, bug-free line chart
  const svgW = 720;
  const svgH = 220;
  const padX = 45;
  const padY = 25;
  const drawW = svgW - padX * 2;
  const drawH = svgH - padY * 2;

  const points = lineChartData.map((d, i) => {
    const x = lineChartData.length === 1
      ? padX + drawW / 2
      : padX + (i / (lineChartData.length - 1)) * drawW;
    const y = (svgH - padY) - (d.النسبة / 100) * drawH;
    return { x, y, data: d, index: i };
  });

  const gridPercentages = [0, 20, 40, 60, 80, 100];

  return (
    <div className="space-y-6 font-sans text-right">

      {/* Intro Header */}
      <div className="bg-[#14141A] p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="order-2 md:order-1 text-right w-full md:w-auto">
          <div className="flex items-center gap-2 justify-end mb-1">
            <span className="text-xxs px-2.5 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full font-bold">
              التقرير الأكاديمي لجعبة {collegeOnly} - {universityOnly} 🏛️
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
          <h2 className="text-lg font-bold text-white">لوحة ذكاء الأداء والتحليل الأكاديمي لـ {universityOnly}</h2>
          <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
            مستند معايير إحصائي يوضح تحصيل الطالب المتميز <span className="text-blue-400 font-bold">{student?.name || 'الطالب'}</span> ونقاط القوة والضعف في المقررات.
          </p>
        </div>
        
        <div className="order-1 md:order-2 flex flex-wrap items-center gap-2 justify-end">
          <button
            onClick={() => {
              setIsExportingTranscript(true);
              setTimeout(() => {
                setIsExportingTranscript(false);
                window.print();
              }, 1200);
            }}
            disabled={isExportingTranscript}
            className="px-3.5 py-2 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-md shadow-emerald-950/40 cursor-pointer border border-emerald-500/10 disabled:opacity-50"
          >
            {isExportingTranscript ? (
              <span className="w-3.5 h-3.5 border-2 border-slate-200 border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <FileDown className="h-3.5 w-3.5 text-emerald-200" />
            )}
            <span>بيان الدرجات الشامل (PDF) 📄</span>
          </button>

          <button
            onClick={() => setShowingHeithamSync(!showingHeithamSync)}
            className="px-3.5 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-md shadow-violet-950/40 cursor-pointer border border-violet-500/20"
          >
            <Sparkles className="h-3.5 w-3.5 text-violet-200 animate-pulse" />
            <span>ربط وتزامن {systemInfo.systemName.split('(')[0].split('لإدارة')[0].trim()} 🎓</span>
          </button>

          <button
            onClick={() => setShowingMockBuilder(true)}
            className="px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>إضافة اختبار محاكى</span>
          </button>
          
          <button
            onClick={handleResetStats}
            className="p-2 bg-[#0D0D10] border border-slate-850 hover:bg-slate-900 text-slate-400 hover:text-white rounded-xl text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer"
            title="إعادة تهيئة الإحصائيات الافتراضية"
          >
            <RotateCw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="flex border-b border-slate-800 pb-0.5 justify-end gap-1.5 md:gap-3 mt-2 flex-wrap" dir="rtl">
        <button
          type="button"
          onClick={() => setActiveTab('analytics')}
          className={`px-3 md:px-5 py-2 text-xxs md:text-xs font-bold transition flex items-center gap-1.5 border-b-2 relative -bottom-[2px] cursor-pointer ${
            activeTab === 'analytics'
              ? 'border-blue-500 text-blue-400 font-sans font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-350 font-sans'
          }`}
        >
          <BarChart2 className="h-4 w-4" />
          <span>لوحة الأداء الأكاديمي 📈</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('classroom')}
          className={`px-3 md:px-5 py-2 text-xxs md:text-xs font-bold transition flex items-center gap-1.5 border-b-2 relative -bottom-[2px] cursor-pointer ${
            activeTab === 'classroom'
              ? 'border-blue-500 text-blue-400 font-sans font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-350 font-sans'
          }`}
        >
          <BookOpen className="h-4 w-4" />
          <span className="relative">
            الكلاس روم والمحاضرات 📚
            {classroomFeed.length > 0 && (
              <span className="absolute -top-1 -right-3 h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
            )}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('curriculum')}
          className={`px-3 md:px-5 py-2 text-xxs md:text-xs font-bold transition flex items-center gap-1.5 border-b-2 relative -bottom-[2px] cursor-pointer ${
            activeTab === 'curriculum'
              ? 'border-blue-500 text-blue-400 font-sans font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-350 font-sans'
          }`}
        >
          <GraduationCap className="h-4 w-4" />
          <span>الدليل ومقررات اللائحة 🎓</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('attendance')}
          className={`px-3 md:px-5 py-2 text-xxs md:text-xs font-bold transition flex items-center gap-1.5 border-b-2 relative -bottom-[2px] cursor-pointer ${
            activeTab === 'attendance'
              ? 'border-blue-500 text-blue-400 font-sans font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-350 font-sans'
          }`}
        >
          <ClipboardCheck className="h-4 w-4" />
          <span>سجل الغياب والحضور 📋</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('todo')}
          className={`px-3 md:px-5 py-2 text-xxs md:text-xs font-bold transition flex items-center gap-1.5 border-b-2 relative -bottom-[2px] cursor-pointer ${
            activeTab === 'todo'
              ? 'border-blue-500 text-blue-400 font-sans font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-350 font-sans'
          }`}
        >
          <ListTodo className="h-4 w-4" />
          <span>جدولة المهام والتكليفات 📝</span>
        </button>
      </div>

      {activeTab === 'classroom' ? (
        <div className="space-y-6" dir="rtl">
          {/* Announcements & alerts headers banner */}
          <div className="bg-[#111115] border border-blue-500/10 p-5 rounded-2xl flex items-center justify-between gap-4 text-right">
            <div>
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-blue-400" />
                <h4 className="text-sm font-black text-white">الملفات والمحاضرات المنشورة بواسطة الهيئة الأكاديمية 🎓</h4>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">تزامن فوري للمواد، تلاخيص الذكاء الاصطناعي واختبارات قياس الفهم الفورية.</p>
            </div>
            <button
              onClick={() => fetchClassroomFeed()}
              className="px-3 py-1.5 bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-300 text-xxs font-bold rounded-lg transition"
            >
              🔄 تحديث الساحة
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left/Main Column - Posts List */}
            <div className="lg:col-span-2 space-y-4">
              {isFeedLoading ? (
                <div className="text-center py-12 bg-[#0D0D10] border border-slate-850 rounded-2xl">
                  <div className="animate-spin rounded-full h-6 w-6 border-2 border-blue-500 border-t-transparent mx-auto mb-2" />
                  <span className="text-xs text-slate-500">جاري مزامنة ساحة المنشورات...</span>
                </div>
              ) : classroomFeed.length === 0 ? (
                <div className="text-center py-12 bg-[#0D0D10] border border-slate-850 rounded-2xl">
                  <span className="text-xs text-slate-500 block">ساحة الكلاس روم فارغة حالياً</span>
                </div>
              ) : (
                mappedClassroomFeed.map((post) => (
                  <div key={post.id} className="bg-[#14141A] p-5 rounded-2xl border border-slate-850 hover:border-slate-800 transition-all space-y-4">
                    <div className="flex justify-between items-start gap-3">
                      <div className="flex items-start gap-2 text-right">
                        <div>
                          <span className={`text-[10px] px-2.5 py-0.5 rounded-md font-sans font-bold inline-block border ${
                            post.alertType === 'urgent'
                              ? 'bg-red-500/10 text-red-400 border-red-550/20'
                              : post.alertType === 'assignment'
                              ? 'bg-amber-500/10 text-amber-400 border-amber-550/20'
                              : 'bg-blue-500/10 text-blue-400 border-blue-550/20'
                          }`}>
                            {post.alertType === 'urgent' ? 'تنبيه عاجل 🚨' : post.alertType === 'assignment' ? 'تكليف دراسي 📁' : 'محاضرة / إعلان 📢'}
                          </span>
                          <h4 className="font-extrabold text-white text-xs md:text-sm mt-1">{post.title}</h4>
                          <span className="text-[10px] text-slate-500 block font-sans font-medium mt-0.5">
                            المادة: <b className="text-slate-350">{post.subject}</b> &bull; منشور بواسطة {post.author} ({post.role === 'doctor' ? 'أستاذ المادة' : 'معيد المادة'})
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono shrink-0">
                        {new Date(post.timestamp).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>

                    <p className="text-xs text-slate-350 leading-relaxed text-right whitespace-pre-line">{post.content}</p>

                    {post.attachments && post.attachments.length > 0 && (
                      <div className="bg-[#0D0D10] p-3 rounded-xl border border-slate-900 space-y-2">
                        <span className="text-[10px] font-bold text-slate-400 block pb-1 border-b border-slate-900">المرفقات والملفات الأكاديمية 📂:</span>
                        {post.attachments.map((file: any, fIdx: number) => (
                          <div key={fIdx} className="flex items-center justify-between text-xxs">
                            <span className="text-slate-400 font-mono">{file.name} ({file.size || '3.5 MB'})</span>
                            <button
                              onClick={() => {
                                alert(`تنبيه: محاكاة تحميل ممتازة للملف بمتصفحك الآمن! تم التحميل التلقائي للمستند: ${file.name}`);
                              }}
                              className="text-blue-400 hover:text-blue-300 font-bold font-sans cursor-pointer flex items-center gap-1"
                            >
                              <FileDown className="h-3 w-3" />
                              تحميل للمتصفح
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Quick AI interactions bar */}
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-900">
                      <button
                        onClick={async () => {
                          setSelectedFeedPost(post);
                          setIsSummarizing(true);
                          setSummaryOutput('');
                          setLectureQuiz([]);
                          setQuizScore(null);
                          setSelectedAnswers({});
                          try {
                            const encRes = await fetch('/api/gemini/summarize', {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ rawText: `${post.title}\n\n${post.content}` })
                            });
                            const data = await encRes.json();
                            if (encRes.ok) {
                              setSummaryOutput(data.data || 'لا يوجد تلخيص كافي حالياً');
                            } else {
                              setSummaryOutput('تجاوزت سعة التلخيص الآمن لعدم توفر مفتاح GEMINI_API_KEY على الخادم.');
                            }
                          } catch (err) {
                            setSummaryOutput('حدث خطأ في طلب التلخيص الذكي.');
                          } finally {
                            setIsSummarizing(false);
                          }
                        }}
                        className="px-3 py-1.5 bg-blue-600/15 hover:bg-blue-600/25 border border-blue-500/25 text-blue-400 text-[10px] font-bold rounded-lg cursor-pointer transition flex items-center gap-1"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        تلخيص ذكي مخصص (AI Summarize) ⚡
                      </button>

                      <button
                        onClick={async () => {
                          setSelectedFeedPost(post);
                          setIsSummarizing(true);
                          setLectureQuiz([]);
                          setQuizScore(null);
                          setSelectedAnswers({});
                          try {
                            const encRes = await fetch('/api/gemini/generate-questions', {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({
                                subject: post.subject,
                                lectureName: post.title,
                                diffGrade: "standard"
                              })
                            });
                            const data = await encRes.json();
                            if (encRes.ok) {
                              setLectureQuiz(data.data || []);
                            } else {
                              alert('تعذر توليد أسئلة لعدم توفر مفتاح GEMINI_API_KEY على الخادم.');
                            }
                          } catch (err) {
                            alert('حدث خطأ أثناء إجراء الاختبار المحاكى.');
                          } finally {
                            setIsSummarizing(false);
                          }
                        }}
                        className="px-3 py-1.5 bg-indigo-600/15 hover:bg-indigo-600/25 border border-indigo-500/25 text-indigo-400 text-[10px] font-bold rounded-lg cursor-pointer transition flex items-center gap-1"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        اختبار تذكيري سريع للمادة 🎯
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Right Column - Registered Subjects List with TA / Dr names */}
            <div className="space-y-4">
              <div className="bg-[#14141A] p-5 rounded-2xl border border-slate-850 space-y-4">
                <div className="flex items-center gap-2 justify-end border-b border-slate-850 pb-2">
                  <span className="text-xs font-black text-white">الهيئة التدريسية ومقرراتها المعتمدة 🏢</span>
                  <Users className="h-4.5 w-4.5 text-blue-400" />
                </div>
                <div className="space-y-3" dir="rtl">
                  {[
                    { sub: 'هندسة البرمجيات', dr: 'أ.د. عاطف غنيم', ta: 'م. ياسمين الخولي' },
                    { sub: 'تحليل وتصميم الخوارزميات', dr: 'أ.د. عاطف مظهر', ta: 'م. أحمد شرف' },
                    { sub: 'نظم قواعد البيانات', dr: 'أ. د. أحمد يس و د. دعاء الرفاعي', ta: 'م. رنا أبو شادي' },
                    { sub: 'أمن المعلومات وبنيتها', dr: 'أستاذ دكتور حاتم الألفي', ta: 'م. عماد رشاد' }
                  ].map((elem, eIdx) => (
                    <div key={eIdx} className="p-3 bg-[#0D0D10] border border-slate-900 rounded-xl space-y-1 text-right">
                      <span className="text-xxs font-black text-blue-400 font-sans block">{elem.sub}</span>
                      <span className="text-[10px] text-slate-300 block">الدكتور المدرس: <b>{elem.dr}</b></span>
                      <span className="text-[9px] text-slate-500 block">المعين / المدرس المساعد: <b>{elem.ta}</b></span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Informative Help Guide */}
              <div className="bg-[#14141A] p-4 rounded-2xl border border-slate-850 text-right">
                <span className="text-xxs font-bold text-slate-400 font-sans block">نظام التعلم الهجين 🏛️</span>
                <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
                  تسمح ساحة الكلاس روم بالتداول الفوري للمستندات والاشعارات الهامة بين دكتور المادة والمعيد لمجموعات السكاشن الطلابية دون تعارض.
                </p>
              </div>
            </div>
          </div>

          {/* AI Overlay Modal for summarizing or taking quiz */}
          {selectedFeedPost && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-[#14141E] border border-slate-800 rounded-2xl p-6 max-w-2xl w-full text-right space-y-4 max-h-[85vh] overflow-y-auto" dir="rtl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h4 className="font-extrabold text-white text-xs md:text-sm">تفاعل الذكاء الاصطناعي مع: {selectedFeedPost.title}</h4>
                  <button
                    onClick={() => {
                      setSelectedFeedPost(null);
                      setSummaryOutput('');
                      setLectureQuiz([]);
                      setQuizScore(null);
                      setSelectedAnswers({});
                    }}
                    className="text-xs bg-slate-900 border border-slate-850 border-slate-800 hover:bg-slate-800 px-3 py-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
                  >
                    أغلق النافذة &times;
                  </button>
                </div>

                {isSummarizing ? (
                  <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-500 border-t-transparent mx-auto mb-2" />
                    <span className="text-xs text-slate-400">جاري التواصل مع خوادم GEMINI الأكاديمية...</span>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Summary Render */}
                    {summaryOutput && (
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-blue-400 block border-b border-slate-900 pb-1">الملخص التلقائي للمحاضرة 📝:</span>
                        <p className="text-xs text-slate-200 leading-relaxed bg-[#0D0D10]/50 p-4 border border-slate-900 rounded-xl whitespace-pre-line">{summaryOutput}</p>
                      </div>
                    )}

                    {/* Quiz Render */}
                    {lectureQuiz.length > 0 && (
                      <div className="space-y-3">
                        <span className="text-xs font-bold text-indigo-400 block border-b border-slate-900 pb-1">الاختبار السريع لقياس الاستيعاب الفوري 🎯:</span>
                        <div className="space-y-4">
                          {lectureQuiz.map((q, qIndex) => (
                            <div key={qIndex} className="bg-[#0D0D10]/50 p-3.5 border border-slate-900 rounded-xl space-y-2 text-right">
                              <span className="text-xs font-extrabold text-white">{qIndex + 1}. {q.question}</span>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                                {q.options.map((option: string, oIdx: number) => {
                                  const isSelected = selectedAnswers[qIndex] === oIdx;
                                  return (
                                    <button
                                      key={oIdx}
                                      onClick={() => setSelectedAnswers({ ...selectedAnswers, [qIndex]: oIdx })}
                                      className={`p-2.5 rounded-lg text-xxs text-right cursor-pointer border transition ${
                                        isSelected
                                          ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400 font-extrabold'
                                          : 'bg-slate-900/50 border-slate-850 text-slate-355 hover:bg-slate-900'
                                      }`}
                                    >
                                      {option}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>

                        {quizScore !== null ? (
                          <div className="p-4 bg-emerald-500/15 border border-emerald-500/25 rounded-xl text-center space-y-1">
                            <span className="text-xs font-extrabold text-emerald-400 block">لقد حصلت على تقييم فوري: {quizScore} من {lectureQuiz.length} 🎉</span>
                            <span className="text-[10px] text-slate-400 block">تم تدوين درجة هذا الاختبار الذاتي بنجاح في متصفحك!</span>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              let correctCount = 0;
                              lectureQuiz.forEach((q, idx) => {
                                if (selectedAnswers[idx] === q.correctIdx) {
                                  correctCount++;
                                }
                              });
                              setQuizScore(correctCount);

                              // Save this challenge to attempts database!
                              const newAttempt: QuizAttempt = {
                                id: `quiz-${Date.now()}`,
                                subject: selectedFeedPost.subject,
                                lectureName: `اختبار فهم: ${selectedFeedPost.title}`,
                                score: correctCount,
                                total: lectureQuiz.length,
                                percentage: Math.round((correctCount / lectureQuiz.length) * 100),
                                level: 'standard',
                                timestamp: new Date().toISOString()
                              };
                              const updatedAttempts = [newAttempt, ...attempts];
                              setAttempts(updatedAttempts);
                              localStorage.setItem('EDUMIND_QUIZ_ATTEMPTS', JSON.stringify(updatedAttempts));
                            }}
                            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 font-bold text-white text-xs rounded-xl cursor-pointer transition shadow-lg"
                          >
                            إرسال الإجابات وتقييم النتيجة
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      ) : activeTab === 'analytics' ? (
        <>
          {/* Year group filter bar (الفرقة الدراسية) */}
      <div className="bg-[#111115] border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 text-right animate-fade-in" dir="rtl">
        <div>
          <span className="text-xs font-bold text-slate-200">تصنيف وعرض الإحصائيات حسب الفرقة الدراسية 🏛️</span>
          <p className="text-[10px] text-slate-500 mt-0.5">يعرض رسم تقييم التطور والتحليلات الأكاديمية والمقررات التابعة للفرقة المبرمجة فقط</p>
        </div>
        <div className="flex flex-wrap gap-1.5 justify-end">
          {[
            { id: 'all', label: 'كافة الفرق والمستويات 📊' },
            { id: 'السنة الأولى (الفرقة الأولى)', label: 'الفرقة الأولى 🐣' },
            { id: 'السنة الثانية (الفرقة الثانية)', label: 'الفرقة الثانية 📚' },
            { id: 'السنة الثالثة (الفرقة الثالثة)', label: 'الفرقة الثالثة 🚀' },
            { id: 'السنة الرابعة (الفرقة الرابعة)', label: 'الفرقة الرابعة 🎓' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedYearGroup(item.id)}
              className={`px-3 py-1.5 rounded-xl text-xxs font-bold transition cursor-pointer border ${
                selectedYearGroup === item.id
                  ? 'bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-950/20'
                  : 'bg-[#0D0D10] border-slate-850 text-slate-400 hover:text-slate-200 hover:bg-[#141419]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {showingHeithamSync && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#14141E] border border-violet-500/30 p-6 rounded-3xl text-right space-y-5"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-sm font-bold text-violet-400 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-violet-400" />
              <span>لوحة الربط والمزامنة الذكية: {systemInfo.systemName} 🎓</span>
            </span>
            <button
              onClick={() => {
                setShowingHeithamSync(false);
                setHeithamError(null);
                setSyncSuccessMsg(null);
              }}
              className="text-xs text-slate-500 hover:text-slate-300 font-bold cursor-pointer"
            >
              إغلاق البوابة
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-[#0A0A0F] border border-slate-850 p-4.5 rounded-2xl space-y-3 text-xs leading-relaxed text-slate-300">
              <p className="font-extrabold text-white text-right flex items-center justify-end gap-1.5">
                <span>💡 خطوات الربط للاستيراد الرقمي والحقن المباشر للدرجات</span>
              </p>
              <ol className="list-decimal list-inside space-y-2 text-right pr-2 text-[11px] text-slate-400">
                {systemInfo.instructions.map((inst, index) => (
                  <li key={index} className="hover:text-slate-300 transition-colors">{inst}</li>
                ))}
              </ol>
            </div>

            <div className="bg-[#101017] border border-slate-850/60 p-4 rounded-2xl flex flex-col justify-between space-y-2">
              <div className="space-y-1">
                <span className="text-[10px] text-violet-400/80 font-bold block">مطور ومسؤول المنظومة الأكاديمية:</span>
                <span className="text-xs text-white font-extrabold block">{systemInfo.systemOwner}</span>
              </div>
              <div className="h-px bg-slate-800/40 my-1"></div>
              <span className="text-slate-400 text-[10px] leading-relaxed block">
                {systemInfo.description}
              </span>
              <div className="pt-2">
                <span className="text-xxs px-2 py-0.5 bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded-full font-bold">
                  مؤمن بالكامل بشهادة SSL 🔒
                </span>
              </div>
            </div>
          </div>

          <form onSubmit={handleHeithamSync} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs text-slate-300 font-extrabold block">ألصق النص المنسوخ من البوابة الأكاديمية لـ {universityOnly}:</label>
              <textarea
                value={heithamText}
                onChange={(e) => setHeithamText(e.target.value)}
                placeholder={systemInfo.placeholderText}
                className="w-full h-32 bg-[#09090D]/90 border border-slate-800 text-xs text-slate-200 p-3 rounded-2xl text-right focus:outline-none focus:border-violet-500/50 resize-y font-mono"
                dir="rtl"
              />
            </div>

            {heithamError && (
              <p className="text-xs text-red-400 font-bold bg-red-950/15 border border-red-500/20 p-3 rounded-xl">
                ⚠️ {heithamError}
              </p>
            )}

            {syncSuccessMsg && (
              <p className="text-xs text-emerald-400 font-bold bg-emerald-950/15 border border-emerald-500/20 p-3 rounded-xl leading-relaxed">
                ✅ {syncSuccessMsg}
              </p>
            )}

            <div className="flex justify-end gap-3 pt-1">
              <button
                type="submit"
                disabled={isParsingHeitham}
                className="px-5 py-3.5 bg-violet-600 hover:bg-violet-500 text-white font-extrabold text-xs rounded-xl shadow-md cursor-pointer transition flex items-center gap-2 justify-center disabled:opacity-50"
              >
                {isParsingHeitham ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-slate-200 border-t-transparent rounded-full animate-spin"></span>
                    <span>جاري تحليل وقراءة بيانات {universityOnly} بالذكاء الاصطناعي...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>مزامنة وأرشفة {systemInfo.systemName.split('(')[0].trim()} 🚀</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {showingMockBuilder && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#181822] border border-blue-500/30 p-5 rounded-2xl text-right space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-805 pb-2">
            <span className="text-xs font-bold text-blue-400">إضافة علامة درجة اختبار لمحاكى الإحصائيات</span>
            <button 
              onClick={() => setShowingMockBuilder(false)}
              className="text-xs text-slate-500 hover:text-slate-350 cursor-pointer"
            >
              إلغاء
            </button>
          </div>
          
          <form onSubmit={handleAddMockAttempt} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-1">
              <label className="text-xxs text-slate-400 font-bold block">مادة الاختبار</label>
              <select
                value={mockSubject}
                onChange={(e) => setMockSubject(e.target.value)}
                className="w-full bg-[#0D0D10] border border-slate-800 text-xs text-slate-200 p-2.5 rounded-xl text-right cursor-pointer"
              >
                {predefinedSubjects.map((s, idx) => (
                  <option key={idx} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xxs text-slate-400 font-bold block">الدرجة المحققة</label>
              <input
                type="number"
                min="0"
                max={mockTotal}
                required
                value={mockScore}
                onChange={(e) => setMockScore(parseInt(e.target.value) || 0)}
                className="w-full bg-[#0D0D10] border border-slate-800 text-xs text-slate-200 p-2 rounded-xl text-right"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xxs text-slate-400 font-bold block">الدرجة الإجمالية (القصوى)</label>
              <input
                type="number"
                min="1"
                required
                value={mockTotal}
                onChange={(e) => setMockTotal(parseInt(e.target.value) || 10)}
                className="w-full bg-[#0D0D10] border border-slate-800 text-xs text-slate-200 p-2 rounded-xl text-right"
              />
            </div>

            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs p-2.5 rounded-xl cursor-pointer shadow transition"
            >
              تثبيت الاختبار وحساب الأداء
            </button>
          </form>
        </motion.div>
      )}

      {/* Interactive GPA Gauge & Peer Leaderboard Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 animate-fade-in text-right" dir="rtl">
        
        {/* RIGHT COLUMN: Interactive Circular GPA Gauge (lg:col-span-5) */}
        <div className="lg:col-span-5 bg-[#14141A] border border-slate-800 p-6 rounded-3xl space-y-6 flex flex-col justify-between shadow-xl">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-850 pb-3">
              <span className="text-[9px] bg-emerald-600/10 text-emerald-400 border border-emerald-500/15 px-2 bg-slate-900/40 font-mono">
                Real-Time GPA Gauge
              </span>
              <div className="flex items-center gap-1.5 justify-end">
                <span className="text-sm font-extrabold text-white">المرصد الفوري للمعدل التراكمي (cGPA)</span>
                <Award className="h-4 w-4 text-emerald-400" />
              </div>
            </div>

            {!hasLinked ? (
              <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-amber-500/10 rounded-full blur-xl animate-pulse" />
                  <div className="relative p-4 bg-amber-600/10 border border-amber-500/30 rounded-full text-amber-400">
                    <Lock className="h-8 w-8" />
                  </div>
                </div>
                <div className="space-y-2 max-w-sm">
                  <h4 className="text-sm font-black text-slate-100">المرصد مقفل مؤقتاً 🔒</h4>
                  <p className="text-xxs text-slate-400 leading-relaxed">
                    لم نتمكن من حساب معدلك التراكمي الفعلي (cGPA) لعدم وجود بيانات أكاديمية حقيقية مسجلة بعد. يرجى المزامنة مع بوابة كليتك لتنشيط المرصد.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowingHeithamSync(true)}
                  className="px-4 py-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md shadow-amber-950/40 cursor-pointer border border-amber-500/20 mx-auto"
                >
                  <Sparkles className="h-3.5 w-3.5 text-amber-200 animate-pulse" />
                  <span>مزامنة البوابة والتشغيل الفوري 🔗</span>
                </button>
              </div>
            ) : (
              <>
                {/* Glowing Circular Progress Gauge */}
                <div className="relative flex flex-col items-center justify-center py-4">
                  <svg className="w-40 h-40 transform -rotate-90">
                    {/* SVG circular background track */}
                    <circle
                      cx="80"
                      cy="80"
                      r="68"
                      className="stroke-slate-850"
                      strokeWidth="10"
                      fill="transparent"
                    />
                    {/* SVG dynamic progress path with gradient */}
                    <motion.circle
                      cx="80"
                      cy="80"
                      r="68"
                      stroke="url(#gpaGaugeGradient)"
                      strokeWidth="12"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 68}
                      initial={{ strokeDashoffset: 2 * Math.PI * 68 }}
                      animate={{ strokeDashoffset: (2 * Math.PI * 68) * (1 - Math.min(calculatedCGPA, 4.0) / 4.0) }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      strokeLinecap="round"
                    />
                    
                    {/* Color Gradients definitions */}
                    <defs>
                      <linearGradient id="gpaGaugeGradient" x1="0.5" y1="0" x2="0.5" y2="1">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="50%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#f43f5e" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* Precise pointer value inside standard indicator gauge */}
                  <div className="absolute text-center space-y-1">
                    <span className="text-xxs text-slate-500 font-bold block leading-none">معدلك التراكمي</span>
                    <span className="text-3xl font-black text-white block tracking-tight font-mono leading-none">
                      {calculatedCGPA.toFixed(2)}
                    </span>
                    <span className="text-[10px] text-emerald-400 font-bold block leading-none">من 4.00</span>
                  </div>
                </div>

                {/* Scale appraisal tag */}
                <div className="bg-[#0A0A0C] border border-slate-900 p-3 rounded-2xl text-center space-y-0.5 font-sans">
                  <span className="text-[10px] text-slate-500 font-bold block">التقدير العام المعتمد:</span>
                  <p className="text-xs font-black text-white">{overallAppreciation}</p>
                </div>
              </>
            )}
          </div>

          {/* Quick Metrics of calculations */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-850/60 text-right font-sans">
            <div className="bg-slate-900/40 border border-slate-850/60 p-2.5 rounded-xl">
              <span className="text-[9px] text-slate-500 block font-bold">الساعات المعتمدة المسجلة:</span>
              <span className="text-xs font-extrabold text-slate-200 mt-0.5 block font-mono">
                {hasLinked ? `${totalRegisteredCreditHours} ساعة` : '--'}
              </span>
            </div>
            <div className="bg-slate-900/40 border border-slate-850/60 p-2.5 rounded-xl">
              <span className="text-[9px] text-slate-500 block font-bold">نقاط الجودة المتراكمة (QP):</span>
              <span className="text-xs font-extrabold text-slate-200 mt-0.5 block font-mono">
                {hasLinked ? totalQualityPoints.toFixed(1) : '--'}
              </span>
            </div>
          </div>

        </div>

        {/* LEFT COLUMN: Student Year Dean's List and Rankings Leaderboard (lg:col-span-7) */}
        <div className="lg:col-span-7 bg-[#14141A] border border-slate-800 p-6 rounded-3xl space-y-4 flex flex-col justify-between shadow-xl">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-850 pb-3">
              <span className="text-[9px] bg-blue-600/10 text-blue-400 border border-blue-500/15 px-2 py-0.5 rounded font-mono">
                Year Rank & Standings
              </span>
              <div className="flex items-center gap-1.5 justify-end">
                <span className="text-sm font-extrabold text-white">ترتيب الطالب وقائمة الشرف للدفعة 🏆</span>
                <TrendingUp className="h-4 w-4 text-emerald-400" />
              </div>
            </div>

            {!hasLinked ? (
              <div className="flex flex-col items-center justify-center py-10 text-center space-y-5">
                <div className="relative">
                  <div className="absolute inset-0 bg-violet-500/10 rounded-full blur-xl animate-pulse" />
                  <div className="relative p-4 bg-violet-600/10 border border-violet-500/30 rounded-full text-violet-400">
                    <Trophy className="h-8 w-8" />
                  </div>
                </div>
                <div className="space-y-2 max-w-md">
                  <h4 className="text-xs font-black text-slate-100 font-sans font-bold">قائمة شرف الدفعة مغلقة مؤقتاً 🏆</h4>
                  <p className="text-xxs text-slate-400 leading-relaxed font-sans">
                    لكي نتمكن من إدراج اسمك وتحديد مركزك الفعلي العام بين زملائك في دفعة {student?.academyLevel || 'المقرر الحالي'} لعام 2026 م، يرجى تفعيل الربط الأكاديمي أولاً.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowingHeithamSync(true)}
                  className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md shadow-violet-950/40 cursor-pointer border border-violet-500/20 mx-auto font-sans"
                >
                  <Sparkles className="h-3.5 w-3.5 text-violet-200 animate-pulse" />
                  <span>ربط بوابة الكلية لفتح الترتيب وسقائف الشرف 🔑</span>
                </button>
              </div>
            ) : (
              <>
                <p className="text-xxs text-slate-400 leading-relaxed text-right font-sans">
                  يتم تصنيف ومطابقة معدلك الأكاديمي تلقائياً مع زملائك بالفرقة الدراسية لعام 2026 م والتقديرات المعتمدة بوزارة التعليم العالي.
                </p>

                {/* Structured Table Listings */}
                <div className="space-y-2 pt-1 font-sans">
                  {[
                    { name: "وسام ممدوح أحمد", gpa: 3.94, rank: "الأول 🥇", appreciation: "ممتاز مع مرتبة الشرف", isCurrentUser: false },
                    { name: "نهى تامر الشناوي", gpa: 3.82, rank: "الثاني 🥈", appreciation: "ممتاز مع مرتبة الشرف", isCurrentUser: false },
                    { 
                      name: student?.name || "حساب الطالب الموحد (أنت)", 
                      gpa: calculatedCGPA, 
                      rank: "حساب...", 
                      appreciation: overallAppreciation, 
                      isCurrentUser: true 
                    },
                    { name: "أمنية طارق البحيري", gpa: 3.31, rank: "الرابع 🎖️", appreciation: "جيد جداً مرتفع", isCurrentUser: false },
                    { name: "رانيا الشربيني حماد", gpa: 3.12, rank: "الخامس 🎖️", appreciation: "جيد جداً", isCurrentUser: false }
                  ]
                  .sort((a, b) => b.gpa - a.gpa)
                  .map((peer, idx) => {
                    const calculatedRankStr = idx === 0 ? "الأول 🥇" : idx === 1 ? "الثاني 🥈" : idx === 2 ? "الثالث 🥉" : `${idx + 1} 🎖️`;
                    return (
                      <div 
                        key={idx} 
                        className={`flex items-center justify-between p-3 rounded-2xl border transition-all text-right ${
                          peer.isCurrentUser 
                            ? 'bg-emerald-950/20 border-emerald-500/45 shadow-sm shadow-emerald-950/25 ring-1 ring-emerald-500/10' 
                            : 'bg-[#0D0D10] border-slate-900 hover:border-slate-800'
                        }`}
                      >
                        {/* CGPA metric */}
                        <div className="flex items-center gap-2 text-left font-mono">
                          <span className={`text-[11px] font-black ${peer.isCurrentUser ? 'text-emerald-400' : 'text-slate-300'}`}>
                            {peer.gpa.toFixed(2)}
                          </span>
                          <span className="text-[9px] text-slate-500">GPA</span>
                        </div>

                        {/* Middle: Student Details */}
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5 justify-end">
                            {peer.isCurrentUser && (
                              <span className="text-[8px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-extrabold font-sans">معدلك الفعلي</span>
                            )}
                            <span className={`text-xs font-black ${peer.isCurrentUser ? 'text-emerald-300' : 'text-slate-100'}`}>
                              {peer.name}
                            </span>
                          </div>
                          <span className="text-[9px] text-slate-500 block">{peer.appreciation}</span>
                        </div>

                        {/* Right: rank badge */}
                        <div className="flex items-center gap-2">
                          <span className="text-xxs text-slate-400 font-bold">{calculatedRankStr}</span>
                          <div className={`h-2.5 w-2.5 rounded-full ${idx === 0 ? 'bg-amber-400' : idx === 1 ? 'bg-slate-350' : idx === 2 ? 'bg-amber-600' : 'bg-slate-700'}`} />
                        </div>

                      </div>
                    );
                  })}
                </div>
              </>
            )}

          </div>

          <div className="text-[10px] text-slate-500 flex justify-between items-center bg-[#0D0D10] p-3 rounded-xl border border-slate-900 mt-2 font-sans">
            <span>الترتيب محدث فورياً بناء على الساعات المقضية</span>
            <span>نسبة الاستحقاق: من مادة {processedSubjects.length} مقررات مسجلة</span>
          </div>

        </div>

      </div>

      {/* Main Stats Bento Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Total Tests Card */}
        <div className="bg-[#14141A] p-5 rounded-2xl border border-slate-800 flex items-center justify-between gap-4 font-sans">
          <div className="text-right">
            <span className="text-xxs text-slate-500 font-bold">الاختبارات المنفذة والذاتية</span>
            <div className="text-2xl font-black text-white mt-1">
              {hasLinked ? totalAttempts : '--'} {hasLinked && <span className="text-xs text-slate-400 font-medium font-sans">امتحانات</span>}
            </div>
            <div className="text-[10px] text-slate-400 mt-1 flex items-center gap-1 justify-end">
              <span>{hasLinked ? 'مسجلة بمتصفحك الفردي' : 'بانتظار ربط الحساب 🔗'}</span>
              <Activity className="h-3 w-3 text-blue-500" />
            </div>
          </div>
          <div className="p-3.5 bg-blue-600/10 text-blue-400 border border-blue-500/25 rounded-2xl">
            {hasLinked ? <HelpCircle className="h-5 w-5" /> : <Lock className="h-5 w-5 text-blue-500" />}
          </div>
        </div>

        {/* Global Competency Card */}
        <div className="bg-[#14141A] p-5 rounded-2xl border border-slate-800 flex items-center justify-between gap-4 font-sans">
          <div className="text-right">
            <span className="text-xxs text-slate-500 font-bold">معدل التحصيل والمعدل التراكمي المقارب</span>
            <div className="text-2xl font-black text-emerald-400 mt-1">
              {hasLinked ? `${avgPercentage}%` : '--'}
            </div>
            <div className="text-[10px] text-slate-400 mt-1 flex items-center gap-1 justify-end">
              <span>{hasLinked ? (avgPercentage >= 85 ? 'تقدير عام ممتاز' : avgPercentage >= 65 ? 'تقدير عام جيد جداً' : 'بحاجة للمزيد من المراجعة') : 'مستوى التحصيل غير متاح 🔒'}</span>
              <Award className="h-3 w-3 text-emerald-400" />
            </div>
          </div>
          <div className="p-3.5 bg-emerald-600/10 text-emerald-400 border border-emerald-500/25 rounded-2xl">
            {hasLinked ? <TrendingUp className="h-5 w-5" /> : <Lock className="h-5 w-5 text-emerald-400" />}
          </div>
        </div>

        {/* Strongest Subject Card */}
        <div className="bg-[#14141A] p-5 rounded-2xl border border-slate-800 flex items-center justify-between gap-4 font-sans">
          <div className="text-right">
            <span className="text-xxs text-slate-500 font-bold">نقطة القوة الأبرز</span>
            <div className="text-sm font-black text-white mt-2 truncate max-w-[150px]">
              {hasLinked ? (
                processedSubjects.length > 0
                  ? [...processedSubjects].sort((a, b) => b.averagePercentage - a.averagePercentage)[0].subject
                  : 'بانتظار القياس'
              ) : '--'}
            </div>
            <div className="text-[10px] text-emerald-400 mt-1">
              {hasLinked ? 'تحصيل مذهل بمستوى علمي فائق' : 'نقاط القوة غير مقاسة 🔒'}
            </div>
          </div>
          <div className="p-3.5 bg-indigo-600/10 text-indigo-400 border border-indigo-500/25 rounded-2xl">
            {hasLinked ? <BookMarked className="h-5 w-5" /> : <Lock className="h-5 w-5 text-indigo-400" />}
          </div>
        </div>

        {/* Recommendation Needed Area */}
        <div className="bg-[#14141A] p-5 rounded-2xl border border-slate-800 flex items-center justify-between gap-4 font-sans">
          <div className="text-right">
            <span className="text-xxs text-slate-500 font-bold">المادة الأكثر تطلباً للمراجعة اليومية</span>
            <div className="text-sm font-black text-red-400 mt-2 truncate max-w-[150px]">
              {hasLinked ? (weakestSubjectObj ? weakestSubjectObj.subject : 'مستقر بامتياز') : '--'}
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              {hasLinked ? `مستوى استيعاب ${weakestSubjectObj ? `${weakestSubjectObj.averagePercentage}%` : 'كامل 100%'}` : 'توصيات المراجعة مغلقة 🔒'}
            </div>
          </div>
          <div className="p-3.5 bg-red-600/10 text-red-400 border border-red-500/25 rounded-2xl">
            {hasLinked ? <AlertCircle className="h-5 w-5" /> : <Lock className="h-5 w-5 text-red-400" />}
          </div>
        </div>

      </div>

      {/* Upper Analytical Layout Grid - Side by Side Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

         {/* Right Column / Primary Diagnostic Advisor (taking lg:col-span-12 xl:col-span-7 for maximum prominence) */}
         <div id="diagnostic_advisor_panel" className="lg:col-span-12 xl:col-span-7 flex flex-col">
          <div className="bg-[#14141A] hover:bg-[#151520]/80 transition-all duration-300 p-6 rounded-3xl border border-slate-800 hover:border-emerald-500/20 shadow-xl text-right flex flex-col justify-between h-full space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-850 pb-3">
                <span className="text-xxs text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg">
                  Academic Advisor Engine
                </span>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-white text-sm md:text-base">تشخيص مواطن القوة والضعف والحلول الذكية</h3>
                  <Sparkles className="h-5 w-5 text-emerald-400" />
                </div>
              </div>

              {!hasLinked ? (
                <div className="flex flex-col items-center justify-center py-10 text-center space-y-5">
                  <div className="relative">
                    <div className="absolute inset-0 bg-emerald-500/10 rounded-full blur-xl animate-pulse" />
                    <div className="relative p-4 bg-emerald-600/10 border border-emerald-500/30 rounded-full text-emerald-400">
                      <Lock className="h-8 w-8" />
                    </div>
                  </div>
                  <div className="space-y-2 max-w-md">
                    <h4 className="text-xs font-black text-slate-100 font-sans font-bold">مساعد التوجيه التشخيصي مقفل مؤقتاً 🔒</h4>
                    <p className="text-xxs text-slate-400 leading-relaxed font-sans">
                      يرجى ربط ومزامنة حسابك لاستيراد السجل الدراسي، ومن ثم التمكين الفوري لتحليل نقاط القوة والضعف ومواطن التحسين التلقائية بالذكاء الاصطناعي.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowingHeithamSync(true)}
                    className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-400 hover:to-emerald-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md shadow-emerald-950/40 cursor-pointer border border-emerald-500/20 mx-auto font-sans"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-emerald-200 animate-pulse" />
                    <span>سحب التوصيات والربط الأكاديمي أولاً 🔗</span>
                  </button>
                </div>
              ) : activeAnalysis ? (
                <div className="space-y-5 font-sans text-xs">
                  
                  {/* Active Subject header info */}
                  <div className="bg-[#0D0D10] p-3 rounded-2xl border border-slate-900 flex justify-between items-center shadow-inner">
                    <div className="text-left font-mono">
                      <span className="text-emerald-400 font-extrabold text-sm">{activeAnalysis.averagePercentage}%</span>
                      <span className="text-[10px] text-slate-500 block">مرجع الكفاءة</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block font-bold">التحليل التفصيلي لمقرر:</span>
                      <h4 className="text-xs font-black text-white mt-0.5">{activeAnalysis.subject}</h4>
                    </div>
                  </div>

                  {/* Highly structured lists of strengths and weaknesses */}
                  <div className="space-y-4">
                    
                    {/* Strengths List (Points of strength) */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 justify-end text-emerald-400 font-bold text-xs">
                        <span>نقاط القوة المستوعبة والمكتسبة ⭐</span>
                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      </div>
                      <ul className="space-y-1.5 bg-emerald-950/10 border border-emerald-500/15 p-3.5 rounded-2xl text-slate-200">
                        {activeAnalysis.strongTopics.map((topic, i) => (
                          <li key={i} className="flex items-start gap-1.5 justify-end text-xxs leading-relaxed">
                            <span className="text-right">{topic}</span>
                            <CheckCircle className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Weaknesses List (Points of improvement and difficulty) */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 justify-end text-red-400 font-bold text-xs">
                        <span>نقاط الضعف ومواطن التركيز العاجل ⚠️</span>
                        <div className="h-1.5 w-1.5 rounded-full bg-red-400" />
                      </div>
                      <ul className="space-y-1.5 bg-red-950/10 border border-red-500/15 p-3.5 rounded-2xl text-slate-200">
                        {activeAnalysis.weakTopics.map((topic, i) => (
                          <li key={i} className="flex items-start gap-1.5 justify-end text-xxs leading-relaxed">
                            <span className="text-right">{topic}</span>
                            <AlertCircle className="h-3.5 w-3.5 text-red-400 shrink-0 mt-0.5" />
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Custom Recommendations Block */}
                  <div className="bg-[#0D0D10] p-4 rounded-2xl border border-slate-900 space-y-1.5 shadow-inner">
                    <span className="text-[10px] font-bold text-slate-400 block">الإجراء الطبي الطبي لرفع الاستحقاق والدرجة:</span>
                    <p className="text-xxs leading-relaxed text-slate-300">{activeAnalysis.recommendation}</p>
                  </div>

                </div>
              ) : (
                <div className="text-center py-16 text-slate-500 text-xs">قم بتزويد اختبارات لتوليد تشخيص أكاديمي</div>
              )}
            </div>
          </div>
        </div>

        {/* Left Column / Subject Progress List (taking lg:col-span-5) */}
        <div id="subject_progress_panel" className="lg:col-span-12 xl:col-span-5 flex flex-col justify-between bg-[#14141A] p-6 rounded-3xl border border-slate-800 space-y-6">
          {!hasLinked ? (
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-4 my-auto">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-xl animate-pulse" />
                <div className="relative p-4 bg-blue-600/10 border border-blue-500/30 rounded-full text-blue-400">
                  <Lock className="h-8 w-8" />
                </div>
              </div>
              <div className="space-y-2 max-w-sm">
                <h4 className="text-sm font-black text-slate-100">الأداء حسب المقررات مغلق 📊</h4>
                <p className="text-xxs text-slate-400 leading-relaxed font-sans font-medium">
                  مستوى تحصيل المقررات الأكاديمية مغلق حالياً مالم تقم بربط البوابة الجامعية لاستيراد سجل الدرجات.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowingHeithamSync(true)}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md shadow-blue-950/40 cursor-pointer border border-blue-500/20 mx-auto font-sans"
              >
                <Sparkles className="h-3.5 w-3.5 text-blue-200 animate-pulse" />
                <span>ربط الحساب وتفعيل الأداء المقرري 🔗</span>
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-slate-850 pb-3">
                  <div className="text-[10px] text-slate-500 bg-[#0D0D10] px-3 py-1 rounded-lg border border-slate-850 font-mono">
                    Live Interactive Visual Graph
                  </div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-white text-sm">مستويات الأداء الدراسي حسب المقررات</h3>
                    <BarChart2 className="h-4.5 w-4.5 text-blue-400" />
                  </div>
                </div>

                {attempts.length === 0 ? (
                  <div className="text-center py-12 text-slate-500 text-xs">لا يوجد بيانات اختبارات متاحة لحساب المنحنيات</div>
                ) : (
                  <div className="space-y-4">
                    {/* Custom SVG Graphical Chart detailing Subject averages against thresholds */}
                    <div className="bg-[#0D0D10] p-4 rounded-2xl border border-slate-900 space-y-4">
                      
                      {/* SVG Chart Axis Labels */}
                      <div className="flex justify-between items-center text-xxs text-slate-500 font-bold px-1" dir="rtl">
                        <span>المادة الأكاديمية</span>
                        <div className="flex items-center gap-3">
                          <span>ضعيف</span>
                          <span>متوسط</span>
                          <span>متميز</span>
                        </div>
                      </div>

                      <div className="space-y-4 pt-1">
                        {processedSubjects.map((subjectData, idx) => {
                          const isSelected = selectedSubject === subjectData.subject || (!selectedSubject && weakestSubjectObj?.subject === subjectData.subject);
                          return (
                            <div 
                              key={idx} 
                              onClick={() => setSelectedSubject(subjectData.subject)}
                              className={`space-y-1.5 cursor-pointer p-2.5 rounded-xl transition-all border ${
                                isSelected 
                                  ? 'bg-blue-600/5 border-blue-500/40 shadow-sm' 
                                  : 'border-transparent hover:bg-slate-900/40'
                              }`}
                            >
                              <div className="flex justify-between items-center text-xs">
                                <span className="font-mono text-[9px] text-slate-500 bg-[#14141A] px-1.5 py-0.5 rounded border border-slate-800">
                                  {subjectData.attemptsCount} اختبارات
                                </span>
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[9px] px-1.5 py-0.5 rounded font-bold" style={{
                                    color: subjectData.levelInfo === 'excellent' ? '#34d399' : subjectData.levelInfo === 'very_good' ? '#60a5fa' : '#f87171',
                                    backgroundColor: subjectData.levelInfo === 'excellent' ? 'rgba(52,211,153,0.1)' : subjectData.levelInfo === 'very_good' ? 'rgba(96,165,250,0.1)' : 'rgba(248,113,113,0.1)'
                                  }}>
                                    {subjectData.levelInfo === 'excellent' ? 'ممتاز ⭐' : subjectData.levelInfo === 'very_good' ? 'جيد جداً ✨' : 'بحاجة لمتابعة ⚠️'}
                                  </span>
                                  <span className="font-bold text-white text-xs">{subjectData.subject}</span>
                                </div>
                              </div>

                              {/* Responsive Progress Bar */}
                              <div className="relative w-full bg-slate-900 h-3 rounded-full overflow-hidden border border-slate-800">
                                {/* Segment lines for visuals */}
                                <div className="absolute left-[50%] top-0 h-full w-0.5 bg-slate-800/80 z-10" />
                                <div className="absolute left-[75%] top-0 h-full w-0.5 bg-slate-800/80 z-10" />
                                
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${subjectData.averagePercentage}%` }}
                                  transition={{ duration: 0.8 }}
                                  className={`h-full rounded-full ${
                                    subjectData.averagePercentage >= 85 
                                      ? 'bg-gradient-to-r from-emerald-600 to-emerald-400' 
                                      : subjectData.averagePercentage >= 65 
                                      ? 'bg-gradient-to-r from-blue-600 to-blue-400' 
                                      : 'bg-gradient-to-r from-red-600 to-red-400'
                                  }`}
                                />
                              </div>

                              {/* Sub level values indicators on bar */}
                              <div className="flex justify-between items-center text-[9px]">
                                <span className="text-slate-500 font-mono">0%</span>
                                <span className="text-slate-500 font-mono">50%</span>
                                <span className="text-slate-500 font-mono">75%</span>
                                <span className="text-blue-400 font-black font-mono">{subjectData.averagePercentage}%</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                    </div>
                  </div>
                )}
              </div>

              {/* Informative Guidance Advice Card */}
              <div className="p-4 bg-blue-950/10 border border-blue-500/10 rounded-2xl flex items-start gap-3 text-right mt-4">
                <Lightbulb className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-blue-300">نصيحة تفاعلية أكاديمية:</span>
                  <p className="text-xxs text-slate-300 leading-relaxed font-sans">
                    انقر فوق أي مقرر دراسي في الرسم البياني أعلاه لمشاهدة تفصيل تقني فوري لمواطن الصعوبة والسهولة وإرشادات الذكاء الاصطناعي لتجاوزها.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

      </div>

      {/* Performance Evolution Line Chart - Prominent & Full-Width */}
      <div id="performance_evolution_row" className="bg-[#14141A] p-6 rounded-3xl border border-slate-800 space-y-6 shadow-xl">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-slate-850 pb-3" dir="rtl">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-lg">
              <Activity className="h-4 w-4" />
            </div>
            <div>
              <h4 className="font-bold text-white text-xs md:text-sm">منحنى تطور الأداء والدرجات الأكاديمية عبر الزمن</h4>
              <p className="text-[10px] text-slate-500 mt-0.5">مؤشر زمني ديناميكي يوضح تصاعد مستويات تحصيل الطالب من المحاضرات الأساسية</p>
            </div>
          </div>
          
          {/* Select menu to filter line chart subject evolution */}
          <div className="flex items-center gap-1.5 justify-end">
            <span className="text-[10px] text-slate-400 font-semibold font-sans">تصفية المادة:</span>
            <select
              value={evolutionSubject}
              onChange={(e) => setEvolutionSubject(e.target.value)}
              className="bg-[#14141A] border border-slate-800 rounded-lg text-[10px] text-slate-300 py-1.5 px-3 outline-none focus:border-blue-500 focus:text-white cursor-pointer"
            >
              <option value="all">الأداء العام (المواد مجتمعة)</option>
              {processedSubjects.map((s, idx) => (
                <option key={idx} value={s.subject}>{s.subject}</option>
              ))}
            </select>
          </div>
        </div>

        {!hasLinked ? (
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-xl animate-pulse" />
              <div className="relative p-4 bg-blue-600/10 border border-blue-500/30 rounded-full text-blue-400">
                <Lock className="h-8 w-8" />
              </div>
            </div>
            <div className="space-y-2 max-w-sm">
              <h4 className="text-sm font-black text-slate-100 font-sans font-bold">منحنى التطور الأكاديمي مغلق 📊</h4>
              <p className="text-xxs text-slate-400 leading-relaxed font-sans">
                لم نتمكن من رسم منحنك البياني وتتبع مستويات تحصيلك لعدم إقران بوابة الطالب الأكاديمية بعد.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowingHeithamSync(true)}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md shadow-blue-950/40 cursor-pointer border border-blue-500/20 mx-auto font-sans"
            >
              <Sparkles className="h-3.5 w-3.5 text-blue-200 animate-pulse" />
              <span>قم بربط {systemInfo.systemName.split('(')[0].trim()} لاسترجاع مستويات التطور 🔗</span>
            </button>
          </div>
        ) : (
          <>
            {lineChartData.length === 0 ? (
              <p className="text-center py-6 text-slate-500 text-xxs">لا يوجد درجات مدونة لهذه المادة حالياً</p>
            ) : (
              <div className="h-[240px] w-full relative" dir="ltr">
                <svg 
                  viewBox={`0 0 ${svgW} ${svgH}`} 
                  className="w-full h-full overflow-visible"
                >
                  {/* Grid Lines */}
                  {gridPercentages.map((pct) => {
                    const y = (svgH - padY) - (pct / 100) * drawH;
                    return (
                      <g key={pct}>
                        <line 
                          x1={padX} 
                          y1={y} 
                          x2={svgW - padX} 
                          y2={y} 
                          stroke="#1e293b" 
                          strokeWidth={1}
                          strokeDasharray="3 3"
                          opacity={0.6}
                        />
                        <text
                          x={padX - 8}
                          y={y + 3}
                          fill="#64748b"
                          fontSize={9}
                          textAnchor="end"
                          fontFamily="monospace"
                        >
                          {pct}%
                        </text>
                      </g>
                    );
                  })}

                  {/* X-Axis labels & marks */}
                  {points.map((p, i) => (
                    <g key={i}>
                      <line 
                        x1={p.x} 
                        y1={svgH - padY} 
                        x2={p.x} 
                        y2={svgH - padY + 4} 
                        stroke="#1e293b" 
                        strokeWidth={1}
                      />
                      <text
                        x={p.x}
                        y={svgH - padY + 14}
                        fill="#64748b"
                        fontSize={8}
                        textAnchor="middle"
                      >
                        {p.data.pointKey}
                      </text>
                    </g>
                  ))}

                  {/* Area Under Line (Gradient Fill) */}
                  {points.length > 0 && (
                    <>
                      <defs>
                        <linearGradient id="chartAreaGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      <path
                        d={`M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ') + ` L ${points[points.length - 1].x} ${svgH - padY} L ${points[0].x} ${svgH - padY} Z`}
                        fill="url(#chartAreaGradient)"
                      />
                    </>
                  )}

                  {/* Line Path */}
                  {points.length > 0 && (
                    <path
                      d={`M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ')}
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth={2.5}
                    />
                  )}

                  {/* Glowing Hoverable/Interactive Points */}
                  {points.map((p, i) => {
                    const isHovered = hoveredPointIndex === i;
                    return (
                      <circle
                        key={i}
                        cx={p.x}
                        cy={p.y}
                        r={isHovered ? 6 : 4}
                        fill={isHovered ? "#38bdf8" : "#14141a"}
                        stroke="#3b82f6"
                        strokeWidth={isHovered ? 2.5 : 2}
                        className="cursor-pointer transition-all duration-150"
                        onMouseEnter={() => setHoveredPointIndex(i)}
                        onMouseLeave={() => setHoveredPointIndex(null)}
                      />
                    );
                  })}
                </svg>

                {/* Interactive Overlay Tooltip absolute-positioned to SVG coordinates % */}
                {hoveredPointIndex !== null && points[hoveredPointIndex] && (
                  <div
                    className="absolute pointer-events-none transition-all duration-150 z-50 text-right"
                    style={{
                      left: `${(points[hoveredPointIndex].x / svgW) * 100}%`,
                      top: `${(points[hoveredPointIndex].y / svgH) * 100}%`,
                      transform: 'translate(-50%, -115%)',
                    }}
                  >
                    <div className="bg-[#141419]/95 backdrop-blur-md border border-slate-800 p-3 py-2.5 rounded-xl shadow-2xl text-right space-y-1 text-xs whitespace-nowrap min-w-[190px]">
                      <p className="font-extrabold text-[#38bdf8] text-xs pb-1 border-b border-slate-800/60 font-sans" dir="rtl">
                        {points[hoveredPointIndex].data.المادة}
                      </p>
                      <p className="text-slate-300 font-medium text-[10px] leading-relaxed max-w-[180px] pt-1 whitespace-normal text-right font-sans" dir="rtl">
                        {points[hoveredPointIndex].data.المحاضرة}
                      </p>
                      <div className="flex items-center gap-1.5 justify-end font-mono border-t border-slate-800/80 pt-1 mt-1">
                        <span className="text-emerald-400 font-black text-xs">{points[hoveredPointIndex].data.النسبة}%</span>
                        <span className="text-slate-500 text-[10px] font-sans">الأداء:</span>
                      </div>
                      <div className="flex items-center gap-1.5 justify-end font-mono">
                        <span className="text-[#38bdf8] font-bold text-xxs">{points[hoveredPointIndex].data.الدرجة}</span>
                        <span className="text-slate-500 text-[10px] font-sans">التقدير الفعلي:</span>
                      </div>
                      <div className="text-slate-500 text-[9px] mt-1 text-left font-mono" dir="ltr">
                        {points[hoveredPointIndex].data.التاريخ}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-between items-center text-[10px] text-slate-500 font-sans border-t border-slate-900 pt-2" dir="rtl">
              <span>محور س: تسلسل قياس المحاولات</span>
              <span>محور ص: مستويات تحصيل الدرجة الأساسية (%)</span>
            </div>
          </>
        )}
      </div>

      {/* Chronological Test History Log */}
      <div className="bg-[#14141A] p-6 rounded-3xl border border-slate-800 space-y-4 text-right">
        
        <div className="flex items-center justify-between border-b border-slate-850 pb-3">
          <span className="text-[10px] text-slate-500 font-mono">Academic Records Database</span>
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-white text-sm">سجل المحاولات ونتائج الاختبارات الذاتية</h3>
            <Calendar className="h-4.5 w-4.5 text-blue-400" />
          </div>
        </div>

        {!hasLinked ? (
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
            <div className="relative">
              <div className="absolute inset-0 bg-violet-500/10 rounded-full blur-xl animate-pulse" />
              <div className="relative p-4 bg-violet-600/10 border border-violet-500/30 rounded-full text-violet-400">
                <Lock className="h-8 w-8" />
              </div>
            </div>
            <div className="space-y-2 max-w-sm">
              <h4 className="text-sm font-black text-slate-100">سجل المحاولات مغلق مؤقتاً 🔒</h4>
              <p className="text-xxs text-slate-400 leading-relaxed font-sans">
                سجل اختباراتك والتحصيل والتقديرات فارغ تماماً حالياً مالم تقم بدمج ومزامنة بياناتك الحقيقية من البوابة الجامعية.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowingHeithamSync(true)}
              className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md shadow-violet-950/40 cursor-pointer border border-violet-500/20 mx-auto font-sans"
            >
              <Sparkles className="h-3.5 w-3.5 text-violet-200 animate-pulse" />
              <span>قم بربط {systemInfo.systemName.split('(')[0].trim()} لاسترجاع السجلات 🔗</span>
            </button>
          </div>
        ) : (
          attempts.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-xs text-center">لا يوجد اختبارات مدونة بسجلك بمتصفحك الحالي</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs border-collapse font-sans">
                <thead>
                  <tr className="border-b border-slate-850 text-slate-400 text-xxs font-bold">
                    <th className="py-2.5 text-center px-2">الإجراءات</th>
                    <th className="py-2.5 text-center px-2">مستوى التحدي</th>
                    <th className="py-2.5 text-center px-2">التحصيل الرقمي</th>
                    <th className="py-2.5 text-center px-2">تاريخ الاختبار</th>
                    <th className="py-2.5 px-4">موضوع ومحاكاة المحاضرة</th>
                    <th className="py-2.5 px-4">المادة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850">
                  {attempts.map((attempt) => (
                    <tr key={attempt.id} className="text-slate-200 hover:bg-slate-900/30 transition-all">
                      
                      <td className="py-3 text-center px-2">
                        <button
                          onClick={() => handleDeleteAttempt(attempt.id)}
                          className="p-1 px-2.5 bg-red-600/10 text-red-400 hover:bg-red-600/20 text-xxs font-bold rounded-lg cursor-pointer transition"
                        >
                          حذف السجل
                        </button>
                      </td>

                      <td className="py-3 text-center px-2">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                          attempt.level === 'deep_challenge' 
                            ? 'bg-purple-600/10 text-purple-400 border border-purple-500/20' 
                            : 'bg-blue-600/10 text-blue-400 border border-blue-500/20'
                        }`}>
                          {attempt.level === 'deep_challenge' ? 'تحدي عميق' : 'قياسي'}
                        </span>
                      </td>

                      <td className="py-3 text-center px-2">
                        <div className="flex flex-col items-center justify-center font-mono">
                          <span className={`font-black ${
                            attempt.percentage >= 85 ? 'text-emerald-400' : attempt.percentage >= 60 ? 'text-blue-400' : 'text-red-400'
                          }`}>
                            {attempt.percentage}%
                          </span>
                          <span className="text-[9px] text-slate-500">({attempt.score} / {attempt.total})</span>
                        </div>
                      </td>

                      <td className="py-3 text-center px-2 font-mono text-[10px] text-slate-400">
                        {new Date(attempt.timestamp).toLocaleDateString('ar-EG', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </td>

                      <td className="py-3 px-4 font-semibold text-xxs text-right leading-relaxed max-w-sm truncate" dir="rtl">
                        {attempt.lectureName}
                      </td>

                      <td className="py-3 px-4 text-xs font-black text-white text-right">
                        {attempt.subject}
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}
      </div>
        </>
      ) : activeTab === 'curriculum' ? (
        <StudentCurriculumView collegeOnly={collegeOnly} universityOnly={universityOnly} student={student} />
      ) : activeTab === 'todo' ? (
        <StudentTodoManager />
      ) : (
        <StudentAttendanceView records={attendanceRecords} />
      )}

      {/* PRINT-ONLY FORMAL TRANSCRIPT DOCUMENT */}
      <OfficialPrintableTranscript student={student} collegeOnly={collegeOnly} universityOnly={universityOnly} attempts={attempts} />

    </div>
  );
}

// =========================================================================
// 1. SUB-COMPONENT: StudentCurriculumView (Accredited Subjects Study Guide)
// =========================================================================
interface StudentCurriculumViewProps {
  collegeOnly: string;
  universityOnly: string;
  student?: any;
}

function StudentCurriculumView({ collegeOnly, universityOnly, student }: StudentCurriculumViewProps) {
  const systemInfo = getUniversitySystem(universityOnly, collegeOnly);
  const dept = student?.department || 'عام';
  const curr = getCollegeCurriculum(collegeOnly, dept);
  const studentLevel = student?.academyLevel || 'السنة الثالثة (الفرقة الثالثة)';

  // Re-map localized names
  const yearsList = Object.keys(curr);

  // Load quiz attempts representing the registered/linked courses from Ibn Al-Haytham connection
  const [attempts] = useState<any[]>(() => {
    try {
      const stored = localStorage.getItem('EDUMIND_QUIZ_ATTEMPTS');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const hasLinked = attempts && attempts.length > 0;

  return (
    <div className="space-y-6 text-right animate-fade-in" dir="rtl">
      
      {/* Visual Ministry Certificate Header Banner */}
      <div className="bg-gradient-to-r from-blue-950/40 via-[#101016] to-slate-900/40 border border-blue-500/20 p-6 rounded-3xl space-y-3">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-1 rounded-full font-bold">
              بيان لائحة التعليم العالي المعتمدة لعام 2026 م 🏛️
            </span>
            <h3 className="text-base md:text-lg font-black text-white">الدليل الدراسي الكامل والمفصل لمقررات الكلية</h3>
            <p className="text-xxs text-slate-400 max-w-2xl leading-relaxed">
              {hasLinked 
                ? `يعرض النظام الآن المقررات والمواد التي قمت بربطها وتسجيلها فعلياً من ${systemInfo.systemName.split('(')[0].trim()}.`
                : "وفقاً للائحة الأكاديمية المعتمدة بوزارة التعليم العالي والبحث العلمي المصرية لعام 2026. المقررات المعروضة موجهة ومنظمة تلقائياً ومطابقة لمسار تخصصك المعتمد."}
            </p>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-2xl shrink-0 flex items-center gap-3">
            <div className="text-right">
              <span className="text-[9px] text-slate-500 block">التخصص الأكاديمي:</span>
              <span className="text-xs font-extrabold text-[#38bdf8] block">{dept || "عام"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of study years */}
      <div className="space-y-6">
        {yearsList.map((yearKey) => {
          const yearCurriculum = curr[yearKey];
          // Check if this card represents the student's current academic year
          const isCurrentYear = studentLevel.includes(yearKey) || (yearKey === 'الفرقة الثالثة' && studentLevel.includes('الثالثة'));

          const filteredTerm1 = yearCurriculum.term1.filter(subj => {
            if (!hasLinked) return true;
            return attempts.some(a => 
              a.subject.trim().toLowerCase().includes(subj.name.trim().toLowerCase()) ||
              subj.name.trim().toLowerCase().includes(a.subject.trim().toLowerCase())
            );
          });

          const filteredTerm2 = yearCurriculum.term2.filter(subj => {
            if (!hasLinked) return true;
            return attempts.some(a => 
              a.subject.trim().toLowerCase().includes(subj.name.trim().toLowerCase()) ||
              subj.name.trim().toLowerCase().includes(a.subject.trim().toLowerCase())
            );
          });

          // If we have linked, but there are no subjects in this year, hide this academic year from rendering!
          if (hasLinked && filteredTerm1.length === 0 && filteredTerm2.length === 0) {
            return null;
          }

          return (
            <div 
              key={yearKey} 
              className={`p-6 rounded-3xl border transition-all duration-300 relative overflow-hidden ${
                isCurrentYear 
                  ? 'bg-[#12121B] border-blue-500/40 shadow-lg shadow-blue-950/10' 
                  : 'bg-[#14141A] border-slate-850 hover:border-slate-800'
              }`}
            >
              {isCurrentYear && (
                <div className="absolute top-0 left-0 bg-blue-600 text-white font-extrabold text-[9px] px-3.5 py-1.5 rounded-br-2xl flex items-center gap-1.5 shadow-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>سنتك ومستوى تسجيلك الأكاديمي الحالي 🎯</span>
                </div>
              )}

              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5 mt-2">
                <span className="text-xxs text-slate-500 bg-[#0D0D10] px-3 py-1 rounded-xl border border-slate-900 font-mono">
                  Standard Code Curriculum 2026
                </span>
                <div className="flex items-center gap-2.5">
                  <h4 className="text-sm md:text-base font-black text-white">{yearKey}</h4>
                  <div className={`h-4.5 w-4.5 rounded-lg flex items-center justify-center font-bold text-xxs ${isCurrentYear ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-800 text-slate-400'}`}>
                    ★
                  </div>
                </div>
              </div>

              {/* Side-by-side Semester grid columns */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* TERM 1 Subjects */}
                <div className="space-y-3.5 bg-[#0C0C0F] p-4.5 rounded-2xl border border-slate-900 font-sans">
                  <h5 className="text-xs font-extrabold text-[#38bdf8] border-b border-slate-800 pb-2 flex items-center justify-between">
                    <span className="text-[10px] text-slate-500 font-mono">1st Semester (Fall)</span>
                    <span>الفصل الدراسي الأول (الترم الأول) 🍂</span>
                  </h5>
                  <div className="space-y-2.5">
                    {filteredTerm1.length === 0 ? (
                      <p className="text-xxs text-slate-500 italic p-3 text-center">لا يوجد مواد مسجلة في هذا الترم</p>
                    ) : (
                      filteredTerm1.map((subj) => (
                        <div key={subj.code} className="p-3 bg-slate-900/40 hover:bg-slate-900 border border-slate-850 hover:border-slate-820 rounded-xl transition flex justify-between items-center text-right">
                          <div className="text-left font-mono">
                            <span className="text-xxs font-black text-slate-500 block">{subj.code}</span>
                            <span className="text-[9px] text-[#38bdf8] block">{subj.creditHours} ساعات</span>
                          </div>
                          <div className="space-y-0.5 max-w-[80%]">
                            <span className="text-xs font-bold text-white block truncate">{subj.name}</span>
                            <div className="flex items-center gap-2 justify-end">
                              <span className="text-[9px] text-slate-500 font-mono block">{subj.englishName}</span>
                              <span className={`text-[8px] font-black px-1.5 py-0.25 rounded-md ${
                                subj.type === 'core' 
                                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                                  : subj.type === 'elective' 
                                  ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' 
                                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}>
                                {subj.type === 'core' ? 'مقرر تخصصي' : subj.type === 'elective' ? 'اختياري قسم' : 'تربوي ثقافي'}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* TERM 2 Subjects */}
                <div className="space-y-3.5 bg-[#0C0C0F] p-4.5 rounded-2xl border border-slate-900 font-sans">
                  <h5 className="text-xs font-extrabold text-[#38bdf8] border-b border-slate-800 pb-2 flex items-center justify-between">
                    <span className="text-[10px] text-slate-500 font-mono">2nd Semester (Spring)</span>
                    <span>الفصل الدراسي الثاني (الترم الثاني) 🌸</span>
                  </h5>
                  <div className="space-y-2.5">
                    {filteredTerm2.length === 0 ? (
                      <p className="text-xxs text-slate-500 italic p-3 text-center">لا يوجد مواد مسجلة في هذا الترم</p>
                    ) : (
                      filteredTerm2.map((subj) => (
                        <div key={subj.code} className="p-3 bg-slate-900/40 hover:bg-slate-900 border border-slate-850 hover:border-slate-820 rounded-xl transition flex justify-between items-center text-right">
                          <div className="text-left font-mono">
                            <span className="text-xxs font-black text-slate-500 block">{subj.code}</span>
                            <span className="text-[9px] text-[#38bdf8] block">{subj.creditHours} ساعات</span>
                          </div>
                          <div className="space-y-0.5 max-w-[80%]">
                            <span className="text-xs font-bold text-white block truncate">{subj.name}</span>
                            <div className="flex items-center gap-2 justify-end">
                              <span className="text-[9px] text-slate-500 font-mono block">{subj.englishName}</span>
                              <span className={`text-[8px] font-black px-1.5 py-0.25 rounded-md ${
                                subj.type === 'core' 
                                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                                  : subj.type === 'elective' 
                                  ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' 
                                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}>
                                {subj.type === 'core' ? 'مقرر تخصصي' : subj.type === 'elective' ? 'اختياري قسم' : 'تربوي ثقافي'}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// =========================================================================
// 2. SUB-COMPONENT: StudentAttendanceView (Attendance & Absences Logs Log)
// =========================================================================
interface StudentAttendanceViewProps {
  records: any[];
}

function StudentAttendanceView({ records }: StudentAttendanceViewProps) {
  const [activeSubjectDetails, setActiveSubjectDetails] = useState<string | null>(null);

  return (
    <div className="space-y-6 text-right animate-fade-in" dir="rtl">
      
      {/* Visual Absences Warnings Banner and Regulations reference */}
      <div className="bg-gradient-to-r from-red-950/20 via-[#14141B] to-slate-900/40 border border-slate-800 p-5 rounded-3xl space-y-3">
        <div className="flex items-center gap-3 justify-end text-red-400 pb-1.5 border-b border-slate-850">
          <h4 className="font-extrabold text-sm text-white">رصد الغياب والحضور ونسبة الاستبعاد الأكاديمي ⏱️</h4>
          <ClipboardCheck className="h-5 w-5 text-red-400" />
        </div>
        <p className="text-xxs text-slate-400 leading-relaxed font-sans">
          وفقاً للمادة 15 من قرار المجلس الأعلى للجامعات المصرية لعام 2026، <b>يُحرم الطالب من دخول الاختبار النهائي</b> للمقرر إذا بلغت نسبة غيابه عن المحاضرات والسكاشن العملية <b>أكثر من 25%</b> دون عذر قانوني مقبول يقره مجلس الكلية. يحسب الغياب تلقائياً ويدون بواسطة دكاترة ومساعدي الهيئة العامة الأكاديمية بالجامعة.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {records.map((rec, rIdx) => {
          const absenceRate = Math.round((rec.absent / rec.totalLectures) * 100);
          const attendanceRate = 100 - absenceRate;
          const needsWarning = attendanceRate < 75;

          return (
            <div 
              key={rIdx} 
              className={`p-6 rounded-3xl bg-[#14141A] border transition-all ${
                needsWarning 
                  ? 'border-red-500/40 shadow-lg shadow-red-950/10' 
                  : 'border-slate-850 hover:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-850">
                <div className="text-left font-mono">
                  <span className={`text-base font-black ${needsWarning ? 'text-red-400' : 'text-emerald-400'}`}>
                    {attendanceRate}%
                  </span>
                  <span className="text-[9px] text-slate-500 block">نسبة الحضور</span>
                </div>
                <div className="text-right">
                  <h4 className="text-xs font-black text-white">{rec.subject}</h4>
                  <span className="text-[9px] text-slate-400 block mt-0.5">
                    حضور {rec.attended} محاضرة من إجمالي {rec.totalLectures}
                  </span>
                </div>
              </div>

              {/* Graphical Progress Bar indicator */}
              <div className="my-4 space-y-1.5">
                <div className="relative w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-850">
                  <div 
                    className={`h-full rounded-full transition-all duration-300 ${
                      needsWarning ? 'bg-red-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${attendanceRate}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono font-bold">
                  <span className={needsWarning ? 'text-red-400' : 'text-slate-500'}>
                    غياب: {rec.absent} محاضرة ({absenceRate}%)
                  </span>
                  <span className="text-slate-500">حضور: {attendanceRate}%</span>
                </div>
              </div>

              {/* Warning box */}
              {needsWarning && (
                <div className="bg-red-950/15 border border-red-500/25 p-3 rounded-2xl text-red-400 text-xxs leading-relaxed mb-4 text-right">
                  ⚠️ <b>تنبيه إنذار الحرمان (تجاوز غيابك 25%):</b> يرجى التوجه لمكتب معيد السكشن لتقديم عذر مرضي لعدم حرمانك من الامتحان النهائي للمادة.
                </div>
              )}

              {/* Expand Dates logs details trigger elements */}
              <div className="space-y-2">
                <button
                  onClick={() => setActiveSubjectDetails(activeSubjectDetails === rec.subject ? null : rec.subject)}
                  className="w-full py-1.5 bg-[#0D0D10] border border-slate-900 rounded-xl text-slate-400 hover:text-white text-[10px] font-bold text-center cursor-pointer transition"
                >
                  {activeSubjectDetails === rec.subject ? '▲ إخفاء وتصغير السجلات التفصيلية' : '▼ عرض تفاصيل تواريخ الحضور والغياب'}
                </button>

                {activeSubjectDetails === rec.subject && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-1.5 bg-[#0D0D10] p-3 rounded-2xl border border-slate-900 text-right text-xxs max-h-[170px] overflow-y-auto"
                  >
                    {rec.history.map((h: any, hIdx: number) => (
                      <div key={hIdx} className="flex justify-between items-center p-1.5 rounded hover:bg-slate-900/60 font-mono">
                        <span className={`px-2 py-0.25 text-[8px] font-bold rounded ${
                          h.status === 'حاضر' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                        }`}>
                          {h.status}
                        </span>
                        <span className="text-slate-400 text-[10px]">{h.date}</span>
                        <span className="text-slate-505 font-bold font-sans">الأسبوع {hIdx + 1}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}

// =========================================================================
// 3. SUB-COMPONENT: OfficialPrintableTranscript (GPA Transcript pdf doc sheet wrapper)
// =========================================================================
interface OfficialPrintableTranscriptProps {
  student?: any;
  collegeOnly: string;
  universityOnly: string;
  attempts: any[];
}

function OfficialPrintableTranscript({ student, collegeOnly, universityOnly, attempts }: OfficialPrintableTranscriptProps) {
  const systemInfo = getUniversitySystem(universityOnly, collegeOnly);
  // Dynamic GPA Calculation for printable transcript
  const subjectsMap = new Map<string, any[]>();
  attempts.forEach((a) => {
    const arr = subjectsMap.get(a.subject) || [];
    arr.push(a);
    subjectsMap.set(a.subject, arr);
  });

  const courseGPADetails = Array.from(subjectsMap.entries()).map(([subj, subjAttempts]) => {
    const pct = Math.round(subjAttempts.reduce((sum, a) => sum + a.percentage, 0) / subjAttempts.length);
    let gp = 0.0;
    if (pct >= 90) gp = 4.0;
    else if (pct >= 85) gp = 3.7;
    else if (pct >= 80) gp = 3.3;
    else if (pct >= 75) gp = 3.0;
    else if (pct >= 70) gp = 2.7;
    else if (pct >= 65) gp = 2.4;
    else if (pct >= 60) gp = 2.0;
    else if (pct >= 50) gp = 1.5;
    else gp = 0.0;

    let ch = 3;
    if (subj.includes("برمجة") || subj.includes("هياكل") || subj.includes("ذكاء")) ch = 4;
    else if (subj.includes("إنساني") || subj.includes("تسويق")) ch = 2;

    const qp = gp * ch;
    return { ch, qp };
  });

  const totalHours = courseGPADetails.reduce((sum, c) => sum + c.ch, 0);
  const totalQuality = courseGPADetails.reduce((sum, c) => sum + c.qp, 0);
  const gpaVal = totalHours > 0 ? totalQuality / totalHours : 3.42;

  let generalAppreciation = "ممتاز مع مرتبة الشرف (Excellent with Honors)";
  if (gpaVal >= 3.6) generalAppreciation = "امتياز مع مرتبة الشرف (Excellent with Honors)";
  else if (gpaVal >= 3.4) generalAppreciation = "امتياز (Excellent)";
  else if (gpaVal >= 3.0) generalAppreciation = "جيد جداً مرتفع (Very Good High)";
  else if (gpaVal >= 2.8) generalAppreciation = "جيد جداً (Very Good)";
  else if (gpaVal >= 2.4) generalAppreciation = "جيد (Good)";
  else if (gpaVal >= 2.0) generalAppreciation = "مقبول (Pass)";
  else generalAppreciation = "ضعيف / راسب (Fail)";

  return (
    <div className="hidden print:block fixed inset-0 z-[99999] bg-white text-black p-12 overflow-y-auto font-sans" dir="rtl">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* State Republic Formal Document Heading header */}
        <div className="flex justify-between items-start border-b-4 border-black pb-6">
          <div className="text-right space-y-1 text-xs">
            <p className="font-extrabold text-sm">جمهورية مصر العربية</p>
            <p className="font-bold">وزارة التعليم العالي والبحث العلمي</p>
            <p className="font-bold">{universityOnly || "جامعة المنوفية"}</p>
            <p className="font-bold text-slate-700">{collegeOnly || "كلية الحاسبات والمعلومات"}</p>
            <p className="text-slate-500 text-[10px]">{systemInfo.systemName}</p>
          </div>
          <div className="text-center space-y-1.5">
            {/* Eagle/Official symbol illustration in SVG */}
            <svg className="w-14 h-14 mx-auto" viewBox="0 0 100 100" fill="none">
              <path d="M50 5 L60 25 L85 25 L65 40 L75 65 L50 50 L25 65 L35 40 L15 25 L40 25 Z" fill="#D4AF37" stroke="#000" strokeWidth="1.5" />
              <circle cx="50" cy="45" r="7" fill="none" stroke="#000" strokeWidth="2" />
            </svg>
            <h1 className="text-base font-black tracking-tight pt-1">سجل تراكمي رسمي معتمد بالدرجات والتقديرات الفصيلة</h1>
            <span className="text-[10px] px-3.5 py-0.5 border border-black/80 rounded-full font-mono">Academic Official GPA Transcript Document</span>
          </div>
          <div className="text-left text-[9px] text-slate-500 space-y-1">
            <p className="font-mono">تاريخ الاستخراج: 2026-05-24</p>
            <p className="font-mono">المرجع: MNF-EH-9824</p>
            <p className="font-mono">الحالة: معتمد وموقع إلكترونياً</p>
          </div>
        </div>

        {/* Student identification table */}
        <div className="border border-black rounded-lg p-5 bg-slate-50/50">
          <h3 className="text-xs font-black border-b border-black pb-1.5 mb-3">بيانات الطالب الأكاديمية والشخصية المعتمدة</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="space-y-0.5">
              <span className="text-[10px] text-slate-500 font-bold block">اسم الطالب كاملاً:</span>
              <span className="font-bold text-sm block">{student?.name || 'الباحث الأكاديمي'}</span>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] text-slate-500 font-bold block">الرقم الأكاديمي (ID):</span>
              <span className="font-mono font-bold block">{student?.academicId || '—'}</span>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] text-slate-500 font-bold block">الرقم القومي (National ID):</span>
              <span className="font-mono font-bold block">{student?.nationalId || '—'}</span>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] text-slate-500 font-bold block">المستوى والفرقة الحالية:</span>
              <span className="font-bold block">{student?.academyLevel || 'السنة الثالثة (الفرقة الثالثة)'}</span>
            </div>
          </div>
        </div>

        {/* Subjects list grid data table */}
        <div className="space-y-3">
          <h3 className="text-xs font-black border-b-2 border-black pb-2">بيان المقررات الدراسية وتقديرات الفصل الدراسي الأول والثاني</h3>
          <table className="w-full text-right text-xs border border-slate-300">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-300 font-black">
                <th className="p-2 border-r border-slate-300 text-center">الرمز الأكاديمي</th>
                <th className="p-2 border-r border-slate-300">اسم المقرر المسجل</th>
                <th className="p-2 border-r border-slate-300 text-center">الساعات المستوفاة</th>
                <th className="p-2 border-r border-slate-300 text-center">النهاية العظمى</th>
                <th className="p-2 border-r border-slate-300 text-center">الدرجة المكتسبة</th>
                <th className="p-2 border-r border-slate-300 text-center">التقدير الأصيل</th>
                <th className="p-2 text-center">النقاط تراكمي</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-300">
              {[
                { code: 'CS311', sub: 'الذكاء الاصطناعي وبنيته الموزعة', hours: 3, total: 100, score: 94, grade: 'امتياز A+', points: '4.00' },
                { code: 'CS312', sub: 'هندسة البرمجيات وبناء النماذج', hours: 3, total: 100, score: 88, grade: 'ممتاز A', points: '3.70' },
                { code: 'CS313', sub: 'نظم إدارة قواعد البيانات DBMS', hours: 3, total: 100, score: 85, grade: 'جيد جدا مرتفع B+', points: '3.30' },
                { code: 'CS314', sub: 'شبكات واتصالات الحاسبات والطبقات السبعة', hours: 3, total: 100, score: 79, grade: 'جيد جدا B', points: '3.00' },
                { code: 'HU315', sub: 'أخلاقيات الممارسة المهنية وحقوق الإنسان', hours: 2, total: 50, score: 48, grade: 'امتياز A+', points: '4.00' },
                { code: 'CS316', sub: 'تحليل وتصميم الخوارزميات Complexity', hours: 3, total: 100, score: 82, grade: 'جيد جدا مرتفع B+', points: '3.30' }
              ].map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50">
                  <td className="p-2 border-r border-slate-300 text-center font-mono">{item.code}</td>
                  <td className="p-2 border-r border-slate-300 font-bold">{item.sub}</td>
                  <td className="p-2 border-r border-slate-300 text-center font-mono">{item.hours}</td>
                  <td className="p-2 border-r border-slate-300 text-center font-mono">{item.total}</td>
                  <td className="p-2 border-r border-slate-300 text-center font-mono">{item.score}</td>
                  <td className="p-2 border-r border-slate-300 text-center font-bold">{item.grade}</td>
                  <td className="p-2 text-center font-mono">{item.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* GPA Summary box */}
        <div className="border-t-2 border-black pt-5 flex justify-between items-center bg-slate-50 p-4 border border-slate-300 rounded-lg">
          <div className="text-right">
            <p className="text-xs font-black">النتيجة التقديرية العامة لمستوى بيان الدرجات:</p>
            <p className="text-sm font-black text-slate-800 pt-1">درجة التقدير العام: <span className="text-emerald-700">{generalAppreciation}</span></p>
          </div>
          <div className="flex gap-4 text-center">
            <div className="p-2 bg-slate-100 border border-slate-300 rounded-lg">
              <span className="text-[10px] text-slate-500 block font-bold">المعدل التراكمي (GPA):</span>
              <span className="text-base font-black font-mono">{gpaVal.toFixed(2)} / 4.00</span>
            </div>
            <div className="p-2 bg-slate-100 border border-slate-300 rounded-lg">
              <span className="text-[10px] text-slate-500 block font-bold">إجمالي الساعات المسجلة:</span>
              <span className="text-base font-black font-mono">{totalHours > 0 ? totalHours : 17} ساعة معتمدة</span>
            </div>
          </div>
        </div>

        {/* Seal and Signatures row elements */}
        <div className="pt-8 grid grid-cols-3 gap-8 text-center text-xs">
          <div className="space-y-4">
            <span className="font-extrabold block">رئيس قسم التسجيل وشؤون الطلاب ✍️</span>
            <div className="w-24 h-0.5 bg-black mx-auto"></div>
            <span className="text-[10px] text-slate-400 block font-mono">الإمضاء: ........................</span>
          </div>

          <div className="space-y-2 flex flex-col items-center justify-center">
            {/* Signature Seal watermark visual QR symbol */}
            <span className="text-[10px] font-bold text-slate-500 block">ختم الكلية الرقمي المعتمد QR</span>
            <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" stroke="currentColor">
              <rect x="10" y="10" width="80" height="80" strokeWidth="2" />
              <rect x="20" y="20" width="20" height="20" strokeWidth="2" />
              <rect x="60" y="20" width="20" height="20" strokeWidth="2" />
              <rect x="20" y="60" width="20" height="20" strokeWidth="2" />
              <path d="M45 45 H55 V55 H45 Z M50 20 V35 M20 50 H35 M60 55 H80 M55 60 V80" strokeWidth="2" />
            </svg>
            <span className="text-[8px] text-slate-400 font-mono">مؤمن وخاضع لرقابة وزارة الداخلية المصرية</span>
          </div>

          <div className="space-y-4">
            <span className="font-extrabold block">عميد الكلية المعتمد للائحة 🏛️</span>
            <div className="w-24 h-0.5 bg-black mx-auto"></div>
            <span className="text-[10px] text-slate-400 block font-mono">الإمضاء والختم: .......................</span>
          </div>
        </div>

        <div className="text-center pt-10 border-t border-slate-200 text-[10px] text-slate-450 leading-relaxed font-sans">
          بيان درجات مستخرج رسمياً من السحابة المركزية للأرشفة الأكاديمية تحت الإشراف المباشر لوكيل الكلية لشؤون التعليم والطلاب. أي كشط أو تعديل يدوي في هذه الورقة يلغي اعتبارها رسمياً نهائياً.
        </div>

      </div>
    </div>
  );
}
