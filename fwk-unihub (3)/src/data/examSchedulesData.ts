/**
 * Dynamic Academic Exam Database
 * Provides automated schedule arrays for Midterm (الميدترم وأعمال المعيد) & Final Exams (الفاينل)
 * across various colleges and terms.
 */

export interface DynamicExamItem {
  id: string;
  subject: string;
  type: 'midterm' | 'final';
  term: 1 | 2;
  date: string; // ISO format or YYYY-MM-DD
  time: string;
  hall: string;
  durationHours: number;
  totalMarks: number;
}

export const ACADEMIC_EXAM_SCHEDULES: Record<string, DynamicExamItem[]> = {
  // --- COMPUTERS & INFORMATION / AI COLLEGES ---
  'حاسبات': [
    // Term 2 (Second Term - Spring 2026) - Current Term
    {
      id: 'cs-t2-m1',
      subject: 'هياكل البيانات والترابط البرمجي',
      type: 'midterm',
      term: 2,
      date: '2026-04-18',
      time: '10:00 ص - 11:30 ص',
      hall: 'معمل الحاسبات المتقدمة (الدور الثاني)',
      durationHours: 1.5,
      totalMarks: 20
    },
    {
      id: 'cs-t2-m2',
      subject: 'تصميم وتحليل الخوارزميات الذكية',
      type: 'midterm',
      term: 2,
      date: '2026-04-22',
      time: '12:00 م - 01:30 م',
      hall: 'مدرج 3 الغربي (المبنى الجديد)',
      durationHours: 1.5,
      totalMarks: 20
    },
    {
      id: 'cs-t2-f1',
      subject: 'نظم قواعد البيانات وهندسة المعلومات',
      type: 'final',
      term: 2,
      date: '2026-05-30',
      time: '09:00 ص - 12:00 م',
      hall: 'صالة الامتحانات الرئيسية ج',
      durationHours: 3,
      totalMarks: 80
    },
    {
      id: 'cs-t2-f2',
      subject: 'هندسة البرمجيات وإدارة المشروعات',
      type: 'final',
      term: 2,
      date: '2026-06-03',
      time: '09:00 ص - 12:00 م',
      hall: 'مدرج 1 (الدور الأرضي - يمين الممر)',
      durationHours: 3,
      totalMarks: 80
    },
    {
      id: 'cs-t2-f3',
      subject: 'تطوير وهندسة تطبيقات الهواتف المحمولة',
      type: 'final',
      term: 2,
      date: '2026-06-07',
      time: '12:30 م - 03:30 م',
      hall: 'معمل الوسائط المتعددة (الدور الأول)',
      durationHours: 3,
      totalMarks: 80
    },
    {
      id: 'cs-t2-f4',
      subject: 'أمن الشبكات والمعلومات التخصصي',
      type: 'final',
      term: 2,
      date: '2026-06-11',
      time: '09:00 ص - 12:00 م',
      hall: 'صالة المعامل والشبكات الكبرى (الدور الثالث)',
      durationHours: 3,
      totalMarks: 80
    },

    // Term 1 (First Term - Fall 2025)
    {
      id: 'cs-t1-m1',
      subject: 'مبادي برمجة الحاسبات الأساسية',
      type: 'midterm',
      term: 1,
      date: '2025-11-12',
      time: '10:00 ص - 11:30 ص',
      hall: 'معمل الحاسبات الأساسية (معمل 1 القديم)',
      durationHours: 1.5,
      totalMarks: 20
    },
    {
      id: 'cs-t1-m2',
      subject: 'رياضيات الأعداد والترابط المنطقي 1',
      type: 'midterm',
      term: 1,
      date: '2025-11-16',
      time: '12:00 م - 01:30 م',
      hall: 'مدرج 2 (الدور الأرضي)',
      durationHours: 1.5,
      totalMarks: 20
    },
    {
      id: 'cs-t1-f1',
      subject: 'مقدمة في الحاسبات البرمجية والتحليل الرقمي',
      type: 'final',
      term: 1,
      date: '2026-01-10',
      time: '09:00 ص - 11:30 ص',
      hall: 'مدرج 1 (المبنى الجديد)',
      durationHours: 2.5,
      totalMarks: 70
    },
    {
      id: 'cs-t1-f2',
      subject: 'الإحصاء التطبيقي والاحتمالات الرياضية',
      type: 'final',
      term: 1,
      date: '2026-01-15',
      time: '12:00 م - 02:30 م',
      hall: 'صالة الامتحانات الرئيسية ج',
      durationHours: 2.5,
      totalMarks: 70
    }
  ],

  // --- ENGINEERING COLLEGES ---
  'هندسة': [
    // Term 2 - Current Term
    {
      id: 'eng-t2-m1',
      subject: 'هندسة القوى الكهربائية ومحولات الطاقة',
      type: 'midterm',
      term: 2,
      date: '2026-04-19',
      time: '09:00 ص - 10:30 ص',
      hall: 'قاعة الورش والتحليل الكهربي',
      durationHours: 1.5,
      totalMarks: 20
    },
    {
      id: 'eng-t2-m2',
      subject: 'خواص وميكانيكا اختبار المواد الهندسية',
      type: 'midterm',
      term: 2,
      date: '2026-04-23',
      time: '11:00 ص - 12:30 م',
      hall: 'مبنى المدرجات (قاعة هـ)',
      durationHours: 1.5,
      totalMarks: 20
    },
    {
      id: 'eng-t2-f1',
      subject: 'التحليل الرياضي المتقدم والمعادلات التفاضلية 2',
      type: 'final',
      term: 2,
      date: '2026-05-28',
      time: '09:00 ص - 12:00 م',
      hall: 'صالة الامتحانات المركزية أ ب',
      durationHours: 3,
      totalMarks: 90
    },
    {
      id: 'eng-t2-f2',
      subject: 'ديناميكا وتصميم الآلات والمهمات الإنشائية',
      type: 'final',
      term: 2,
      date: '2026-06-02',
      time: '09:00 ص - 12:00 م',
      hall: 'مدرج العمارة واللوحات الهندسية الكبرى',
      durationHours: 3,
      totalMarks: 90
    },
    {
      id: 'eng-t2-f3',
      subject: 'الرسم والنمذجة المجسمة باستخدام الحاسب (CAD)',
      type: 'final',
      term: 2,
      date: '2026-06-06',
      time: '12:30 م - 03:30 م',
      hall: 'معمل الحاسب والتحليل الإنشائي',
      durationHours: 3,
      totalMarks: 80
    },
    {
      id: 'eng-t2-f4',
      subject: 'الخرسانة المسلحة وتصميم المنشآت الهيكلية',
      type: 'final',
      term: 2,
      date: '2026-06-10',
      time: '09:00 ص - 12:00 م',
      hall: 'صالة صياغة الإستاتيكا وورش الإنشاء',
      durationHours: 3,
      totalMarks: 100
    }
  ],

  // --- COMMERCE & BUSINESS COLLEGES ---
  'تجارة': [
    // Term 2 - Current Term
    {
      id: 'com-t2-m1',
      subject: 'مبادئ التسويق الرقمي وبحوث المنتجات',
      type: 'midterm',
      term: 2,
      date: '2026-04-17',
      time: '10:00 ص - 11:30 ص',
      hall: 'مدرج التجارة الرئيسي أ',
      durationHours: 1.5,
      totalMarks: 25
    },
    {
      id: 'com-t2-m2',
      subject: 'نظم المحاسبة الضريبية والتكاليف المباشرة',
      type: 'midterm',
      term: 2,
      date: '2026-04-21',
      time: '12:00 م - 01:30 م',
      hall: 'مدرج 4 بالطابق الأرضي',
      durationHours: 1.5,
      totalMarks: 20
    },
    {
      id: 'com-t2-f1',
      subject: 'الاقتصاد الكلي والتحليل المالي والنقدي',
      type: 'final',
      term: 2,
      date: '2026-05-29',
      time: '09:00 ص - 12:00 م',
      hall: 'مجمع مدرجات كلية التجارة الرئيسي',
      durationHours: 3,
      totalMarks: 75
    },
    {
      id: 'com-t2-f2',
      subject: 'المحاسبة الإحصائية والتحليل المالي التجاري',
      type: 'final',
      term: 2,
      date: '2026-06-01',
      time: '09:00 ص - 11:30 ص',
      hall: 'مبنى الكلية الإداري - صالة 2',
      durationHours: 2.5,
      totalMarks: 75
    },
    {
      id: 'com-t2-f3',
      subject: 'تطبيقات ومراسلات تجارية باللغات الأجنبية',
      type: 'final',
      term: 2,
      date: '2026-06-05',
      time: '12:30 م - 02:30 م',
      hall: 'مدرج السادات بمجمع الكليات',
      durationHours: 2,
      totalMarks: 60
    },
    {
      id: 'com-t2-f4',
      subject: 'القوانين التجارية والتشريعات العمالية الضريبية',
      type: 'final',
      term: 2,
      date: '2026-06-09',
      time: '09:00 ص - 11:30 ص',
      hall: 'مدرج طه حسين المركزي',
      durationHours: 2.5,
      totalMarks: 70
    }
  ],

  // --- SCIENTIFIC & APPLIED SCIENCES COLLEGES ---
  'علوم': [
    // Term 2 - Current Term
    {
      id: 'sci-t2-m1',
      subject: 'التفاعلات العضوية وتحاليل كيمياء البلاستيك',
      type: 'midterm',
      term: 2,
      date: '2026-04-19',
      time: '10:00 ص - 11:30 ص',
      hall: 'معمل الكيمياء الحيوية (المبنى الرئيسي)',
      durationHours: 1.5,
      totalMarks: 20
    },
    {
      id: 'sci-t2-f1',
      subject: 'الفيزياء الكهرومغناطيسية البصرية وتصميم العدسات',
      type: 'final',
      term: 2,
      date: '2026-05-31',
      time: '09:00 ص - 12:00 م',
      hall: 'مدرج الكلية الرئيسي للفرقة الثالثة',
      durationHours: 3,
      totalMarks: 80
    },
    {
      id: 'sci-t2-f2',
      subject: 'تراكيب كيميائية وتفاعلات المواد العضوية البلورية',
      type: 'final',
      term: 2,
      date: '2026-06-04',
      time: '09:00 ص - 12:00 م',
      hall: 'صالة الامتحانات الكبرى لجامعة المنوفية',
      durationHours: 3,
      totalMarks: 100
    }
  ]
};

// Graceful fallback for other colleges to prevent errors
export const FALLBACK_EXAMS: DynamicExamItem[] = [
  // Term 2 (Current Term)
  {
    id: 'gen-t2-m1',
    subject: 'مناهج البحث الأكاديمي وصياغة التقارير',
    type: 'midterm',
    term: 2,
    date: '2026-04-18',
    time: '10:00 ص - 11:30 ص',
    hall: 'مبنى مدرجات الكلية الرئيسي',
    durationHours: 1.5,
    totalMarks: 20
  },
  {
    id: 'gen-t2-f1',
    subject: 'التفكير التحليلي والمهارات المهنية الحديثة',
    type: 'final',
    term: 2,
    date: '2026-05-28',
    time: '09:00 ص - 11:00 ص',
    hall: 'صالة الامتحانات المركزية للجامعة',
    durationHours: 2,
    totalMarks: 70
  },
  {
    id: 'gen-t2-f2',
    subject: 'القضايا المجتمعية والتنمية البيئية المستدامة',
    type: 'final',
    term: 2,
    date: '2026-06-02',
    time: '09:00 ص - 11:00 ص',
    hall: 'صالة الكلية الكبرى والمدرجات التابعة',
    durationHours: 2,
    totalMarks: 75
  }
];

export function getExamsForCollege(collegeName: string): DynamicExamItem[] {
  // Normalize checking
  const lowerName = collegeName.toLowerCase();
  
  if (lowerName.includes('حاسب') || lowerName.includes('ذكاء') || lowerName.includes('computer') || lowerName.includes('ai')) {
    return ACADEMIC_EXAM_SCHEDULES['حاسبات'];
  }
  if (lowerName.includes('هندس') || lowerName.includes('engineering')) {
    return ACADEMIC_EXAM_SCHEDULES['هندسة'];
  }
  if (lowerName.includes('تجارة') || lowerName.includes('إدارة') || lowerName.includes('business') || lowerName.includes('commerce') || lowerName.includes('مالية')) {
    return ACADEMIC_EXAM_SCHEDULES['تجارة'];
  }
  if (lowerName.includes('علوم') || lowerName.includes('science')) {
    return ACADEMIC_EXAM_SCHEDULES['علوم'];
  }
  
  return FALLBACK_EXAMS;
}
