/**
 * Egyptian Universities Regulations (2026) - Complete Academic Curriculum Map
 * Covers core credits, electives, credit hours, and subject classifications by year and term.
 */

export interface CourseSubject {
  code: string;
  name: string;
  englishName: string;
  creditHours: number;
  type: 'core' | 'elective' | 'humanities' | 'practical';
  description?: string;
}

export interface YearCurriculum {
  term1: CourseSubject[];
  term2: CourseSubject[];
}

export interface CollegeCurriculum {
  [year: string]: YearCurriculum; // 'الفرقة الأولى', 'الفرقة الثانية', 'الفرقة الثالثة', 'الفرقة الرابعة', 'الفرقة الخامسة'
}

export const ACADEMIC_YEARS_AR = [
  'الفرقة الأولى',
  'الفرقة الثانية',
  'الفرقة الثالثة',
  'الفرقة الرابعة',
  'الفرقة الخامسة'
];

export const GENERAL_CURRICULUM_DATA: Record<string, CollegeCurriculum> = {
  // 1. Computer Science & AI Profile
  'computers_and_artificial_intelligence': {
    'الفرقة الأولى': {
      term1: [
        { code: 'CS111', name: 'مقدمة في علوم الحاسب والمعلومات', englishName: 'Intro to Computer Science', creditHours: 3, type: 'core' },
        { code: 'CS112', name: 'البرمجة المهيكلة أساسيات', englishName: 'Structured Programming', creditHours: 3, type: 'core' },
        { code: 'MA111', name: 'الرياضيات العامة (1) - التفاضل والتكامل', englishName: 'Calculus & Algebra', creditHours: 3, type: 'core' },
        { code: 'PH111', name: 'الفيزياء والكهربائية الاستاتيكية', englishName: 'Physics I', creditHours: 3, type: 'core' },
        { code: 'EN111', name: 'اللغة الإنجليزية الأكاديمية (1)', englishName: 'Academic English I', creditHours: 2, type: 'humanities' },
        { code: 'HR111', name: 'حقوق الإنسان والتشريعات الأخلاقية', englishName: 'Human Rights', creditHours: 2, type: 'humanities' }
      ],
      term2: [
        { code: 'CS122', name: 'البرمجة شيئية التوجه (OOP)', englishName: 'Object-Oriented Programming', creditHours: 3, type: 'core' },
        { code: 'MA122', name: 'الرياضيات المتقطعة للتشفير', englishName: 'Discrete Mathematics', creditHours: 3, type: 'core' },
        { code: 'EL122', name: 'الدوائر الرقمية والمنطق الإلكتروني', englishName: 'Digital Logic & Electronics', creditHours: 3, type: 'core' },
        { code: 'ST122', name: 'الاحتمالات والإحصاء الرياضي', englishName: 'Probability & Statistics', creditHours: 3, type: 'core' },
        { code: 'EN122', name: 'الكتابة التقنية ومهارات التواصل (2)', englishName: 'Technical English II', creditHours: 2, type: 'humanities' },
        { code: 'ENV122', name: 'علوم البيئة والمجتمع المعاصر', englishName: 'Environmental Sciences', creditHours: 2, type: 'humanities' }
      ]
    },
    'الفرقة الثانية': {
      term1: [
        { code: 'CS211', name: 'هياكل البيانات والتمثيل البرمجي', englishName: 'Data Structures', creditHours: 3, type: 'core' },
        { code: 'CS212', name: 'البرمجة المرئية وقواعد التصاميم', englishName: 'Visual Programming', creditHours: 3, type: 'core' },
        { code: 'MA211', name: 'الجبر الخطي والتحليل الرقمي', englishName: 'Linear Algebra', creditHours: 3, type: 'core' },
        { code: 'IS212', name: 'مبادئ نظم المعلومات والمنشآت', englishName: 'Principles of IS', creditHours: 3, type: 'core' },
        { code: 'CS213', name: 'تنظيم وعمارة الحاسب الآلي', englishName: 'Computer Org & Arch', creditHours: 3, type: 'core' },
        { code: 'HU211', name: 'مهارات القيادة والتفكير النقدي', englishName: 'Critical Thinking Skills', creditHours: 2, type: 'humanities' }
      ],
      term2: [
        { code: 'IS221', name: 'أنظمة إدارة قواعد البيانات السحابية', englishName: 'Database Management Systems', creditHours: 3, type: 'core' },
        { code: 'CS222', name: 'هندسة البرمجيات وبناء الأنظمة الشاملة', englishName: 'Software Engineering', creditHours: 3, type: 'core' },
        { code: 'CS223', name: 'تصميم وتحليل الخوارزميات (Complexity)', englishName: 'Analysis of Algorithms', creditHours: 3, type: 'core' },
        { code: 'CS224', name: 'أنظمة التشغيل الموزعة والمحلية', englishName: 'Operating Systems', creditHours: 3, type: 'core' },
        { code: 'CS225', name: 'اتصالات البيانات وشبكات الحاسب السلكية', englishName: 'Data Communications', creditHours: 3, type: 'core' },
        { code: 'HU222', name: 'أخلاقيات مهنة تكنولوجيا المعلومات ومكافحة الجريمة', englishName: 'Professional Ethics', creditHours: 2, type: 'humanities' }
      ]
    },
    'الفرقة الثالثة': {
      term1: [
        { code: 'CS311', name: 'الذكاء الاصطناعي ونظم الدعم الذكية', englishName: 'Artificial Intelligence', creditHours: 3, type: 'core' },
        { code: 'CS312', name: 'برمجة وتطوير شبكات الويب المتقدمة', englishName: 'Web Engineering Web-Dev', creditHours: 3, type: 'core' },
        { code: 'CS313', name: 'رسوميات الحاسب والواقع المعزز', englishName: 'Computer Graphics', creditHours: 3, type: 'core' },
        { code: 'CS314', name: 'تطوير تطبيقات الهواتف المحمولة الذكية', englishName: 'Mobile Application Development', creditHours: 3, type: 'practical' },
        { code: 'AI311', name: 'التعلم المستند للآلة (Machine Learning)', englishName: 'Machine Learning', creditHours: 3, type: 'core' },
        { code: 'CS315', name: 'مناهج البحث وأدوات الابتكار العلمي', englishName: 'Research Methodology', creditHours: 2, type: 'humanities' }
      ],
      term2: [
        { code: 'CS321', name: 'الأمن السيبراني وحماية شبكات الاتصال', englishName: 'Cyber Security & Cryptography', creditHours: 3, type: 'core' },
        { code: 'AI322', name: 'أنظمة التعلم العميق والشبكات العصبية', englishName: 'Deep Learning', creditHours: 3, type: 'core' },
        { code: 'CS323', name: 'مترجمات ونظريات الأوتوماتا واللغات المحددة', englishName: 'Compilers & Automata', creditHours: 3, type: 'core' },
        { code: 'IS324', name: 'نظم معلومات ذكاء الأعمال الموزعة', englishName: 'Business Intelligence Systems', creditHours: 3, type: 'elective' },
        { code: 'CS325', name: 'تصميم واجهات المستخدم التفاعلية (HCI)', englishName: 'Human-Computer Interaction', creditHours: 3, type: 'core' },
        { code: 'TR321', name: 'التدريب الأكاديمي الميداني في الشركات', englishName: 'Summer Internship', creditHours: 2, type: 'practical' }
      ]
    },
    'الفرقة الرابعة': {
      term1: [
        { code: 'CS411', name: 'أنظمة الحوسبة الموزعة وحساب الشبكات السحابية', englishName: 'Distributed Systems', creditHours: 3, type: 'core' },
        { code: 'AI412', name: 'معالجة اللغات الطبيعية والتنقيب عن الآراء', englishName: 'Natural Language Processing', creditHours: 3, type: 'core' },
        { code: 'CS413', name: 'المعالجة الرقمية للصور والفيديوهات', englishName: 'Image Processing & Vision', creditHours: 3, type: 'core' },
        { code: 'EL414', name: 'مقرر اختياري (1) - تكنولوجيا البلوك تشين والاستقرار', englishName: 'Elective 1: Blockchain', creditHours: 3, type: 'elective' },
        { code: 'GP411', name: 'مشروع التخرج المعتمد (المرحلة الأولى)', englishName: 'Graduation Project I', creditHours: 4, type: 'practical' },
        { code: 'HU411', name: 'إدارة المشروعات البرمجية وتوكيد الجودة', englishName: 'Project Management', creditHours: 2, type: 'humanities' }
      ],
      term2: [
        { code: 'AI421', name: 'إنترنت الأشياء الذكي والمجمعات الذكية (IoT)', englishName: 'Internet of Things IoT', creditHours: 3, type: 'core' },
        { code: 'AI422', name: 'الروبوتات المستقلة والتحكم الحركي الذكي', englishName: 'Robotics', creditHours: 3, type: 'core' },
        { code: 'EL423', name: 'مقرر اختياري (2) - الحوسبة الكمومية والتطبيقات', englishName: 'Elective 2: Quantum Computing', creditHours: 3, type: 'elective' },
        { code: 'ENT421', name: 'ريادة الأعمال التكنولوجية وحاضنات المشروعات', englishName: 'Tech Entrepreneurship', creditHours: 2, type: 'humanities' },
        { code: 'GP422', name: 'مشروع التخرج المعتمد (التقييم والمناقشة النهائية)', englishName: 'Graduation Project II', creditHours: 4, type: 'practical' }
      ]
    }
  },

  // 2. Engineering Profile (5 Years)
  'engineering': {
    'الفرقة الأولى': { // Preparatory Year
      term1: [
        { code: 'ENG011', name: 'الرياضيات الهندسية الإعدادية (1) الجبر والتفاضل', englishName: 'Engineering Mathematics I', creditHours: 4, type: 'core' },
        { code: 'ENG012', name: 'الفيزياء الهندسية (1) ميكانيكا وحرارة', englishName: 'Engineering Physics I', creditHours: 4, type: 'core' },
        { code: 'ENG013', name: 'الكيمياء الهندسية التطبيقية لمواد البناء', englishName: 'Engineering Chemistry', creditHours: 4, type: 'core' },
        { code: 'ENG014', name: 'الرسم الهندسي والاسقاط الأساسي (1)', englishName: 'Engineering Drawing I', creditHours: 3, type: 'practical' },
        { code: 'ENG015', name: 'إنتاج تاريخ الهندسة والتكنولوجيا والورش التقنية', englishName: 'Introduction to Production', creditHours: 2, type: 'practical' },
        { code: 'HU011', name: 'اللغة الإنجليزية والمصطلحات الهندسية', englishName: 'Technical English I', creditHours: 2, type: 'humanities' }
      ],
      term2: [
        { code: 'ENG021', name: 'الرياضيات الهندسية الإعدادية (2) حساب التكامل', englishName: 'Engineering Mathematics II', creditHours: 4, type: 'core' },
        { code: 'ENG022', name: 'الفيزياء الهندسية (2) ضوء وكهربية ومغناطيس', englishName: 'Engineering Physics II', creditHours: 4, type: 'core' },
        { code: 'ENG023', name: 'الميكانيكا الهندسية التطبيقية الاستاتيكا والديناميكا', englishName: 'Applied Mechanics', creditHours: 4, type: 'core' },
        { code: 'ENG024', name: 'الرسم الهندسي بمساعدة الحاسب CAD (2)', englishName: 'Computer-Aided CAD Drawing', creditHours: 3, type: 'practical' },
        { code: 'ENG025', name: 'تكنولوجيا الورش المعدنية والنجارة والقياسات', englishName: 'Workshop Technology', creditHours: 2, type: 'practical' },
        { code: 'HU022', name: 'حقوق الإنسان وقوانين التشييد والسلامة المهنية', englishName: 'Human Rights & Safety', creditHours: 2, type: 'humanities' }
      ]
    },
    'الفرقة الثانية': {
      term1: [
        { code: 'ENG111', name: 'الرياضيات الهندسية المتقدمة (3) المعادلات التفاضلية', englishName: 'Advanced Math III', creditHours: 3, type: 'core' },
        { code: 'CPE112', name: 'ميكانيكا الجوامد وتحليل تفريغ الإجهادات', englishName: 'Mechanics of Solids', creditHours: 3, type: 'core' },
        { code: 'CPE113', name: 'الهندسة الكهربائية والدوائر المترددة', englishName: 'Electrical Circuits I', creditHours: 3, type: 'core' },
        { code: 'CPE114', name: 'علم المواد المتقدم وتصنيف الهياكل الأيونية', englishName: 'Materials Science', creditHours: 3, type: 'core' },
        { code: 'CPE115', name: 'الديناميكا الحرارية والانتقال الهندسي', englishName: 'Engineering Thermodynamics', creditHours: 3, type: 'core' },
        { code: 'HU111', name: 'التفكير العلمي والتطور المعاصر في الإنتاج', englishName: 'Scientific Thinking', creditHours: 2, type: 'humanities' }
      ],
      term2: [
        { code: 'ENG121', name: 'التحليل العددي وحساب الفروق الصفرية (4)', englishName: 'Numerical Analysis IV', creditHours: 3, type: 'core' },
        { code: 'CPE122', name: 'الهندسة الإلكترونية وعناصر الترانزستور', englishName: 'Basic Electronics', creditHours: 3, type: 'core' },
        { code: 'CPE123', name: 'تحليل المنشآت الهندسية والمستويات الإنشائية', englishName: 'Structural Mechanics', creditHours: 3, type: 'core' },
        { code: 'CPE124', name: 'المركبات والتصميم الميداني بالورش والمصانع', englishName: 'Manufacturing Processes', creditHours: 3, type: 'practical' },
        { code: 'CPE125', name: 'البرمجة الإنشائية وحساب الكميات بالكمبيوتر', englishName: 'Engineering Computational Code', creditHours: 3, type: 'core' },
        { code: 'HU122', name: 'الكتابة الفنية وإعداد التقارير الهندسية المهنية', englishName: 'Technical Writing Reports', creditHours: 2, type: 'humanities' }
      ]
    },
    'الفرقة الثالثة': {
      term1: [
        { code: 'ENG211', name: 'نظم التحكم الآلي ونظريات التعليق الارتجاعي', englishName: 'Automatic Control Systems', creditHours: 3, type: 'core' },
        { code: 'CPE212', name: 'ميكانيكا الموائع والضغط الهيدروليكي الموزع', englishName: 'Fluid Mechanics', creditHours: 3, type: 'core' },
        { code: 'CPE213', name: 'الآلات الكهربائية وقوى المحركات الحثية', englishName: 'Electrical Machines', creditHours: 3, type: 'core' },
        { code: 'CPE214', name: 'تصميم عناصر الآلات الميكانيكية والتحميل الإيجابي', englishName: 'Machine Elements Design I', creditHours: 3, type: 'core' },
        { code: 'HU211', name: 'الاقتصاد الهندسي ودراسات الجدوى المالية للإنتاج', englishName: 'Engineering Economy', creditHours: 2, type: 'humanities' }
      ],
      term2: [
        { code: 'CPE221', name: 'نظم معالجة الإشارات والتمثيل الترددي للموجات', englishName: 'Signals & Systems Analysis', creditHours: 3, type: 'core' },
        { code: 'CPE222', name: 'إلكترونيات القوى والمعدلات المتكاملة للتشغيل', englishName: 'Power Electronics', creditHours: 3, type: 'core' },
        { code: 'CPE223', name: 'انتقال الحرارة بالحمل والتوصيل والإشعاع', englishName: 'Heat Transfer Technology', creditHours: 3, type: 'core' },
        { code: 'CPE224', name: 'هندسة الكهرباء الميكاترونكس والحساسات التفاعلية', englishName: 'Sensors & Mechatronics', creditHours: 3, type: 'core' },
        { code: 'TR221', name: 'التدريب العملي الصيفي بمواقع العمل والمصانع', englishName: 'Summer Traineeship', creditHours: 2, type: 'practical' }
      ]
    },
    'الفرقة الرابعة': {
      term1: [
        { code: 'CPE311', name: 'التصميم المتقدم باستخدام برمجيات ثلاثية الأبعاد', englishName: 'Advanced 3D Engineering Design', creditHours: 3, type: 'core' },
        { code: 'CPE312', name: 'هندسة القوى الكهربائية ومحطات التوزيع الشاملة', englishName: 'Electrical Power Power Grids', creditHours: 3, type: 'core' },
        { code: 'CPE313', name: 'اهتزازات الآلات والصوتيات الميكانيكية والتوازن', englishName: 'Machine Vibrations Acoustics', creditHours: 3, type: 'core' },
        { code: 'CPE314', name: 'مقرر اختياري (1) طاقة هيدروجينية أو مواد حيوية', englishName: 'Elective 1: Energy Biomaterials', creditHours: 3, type: 'elective' },
        { code: 'GP311', name: 'مشروع التخرج المنهجي الاستكشافي المتكامل (ج1)', englishName: 'Cap-Grad Project I', creditHours: 3, type: 'practical' }
      ],
      term2: [
        { code: 'CPE321', name: 'نظم القوى الهيدروليكية وبوابات التحكم بالضغط', englishName: 'Hydraulic Systems Control', creditHours: 3, type: 'core' },
        { code: 'CPE322', name: 'التطبيقات العملية للصيانة الهندسية وأعطال المحركات', englishName: 'Systems Maintenance Troubleshooting', creditHours: 3, type: 'core' },
        { code: 'CPE323', name: 'مقرر اختياري (2) هندسة الفضاء والأنظمة الميكانيكية', englishName: 'Elective 2: Rocket Science Aerospace', creditHours: 3, type: 'elective' },
        { code: 'GP322', name: 'مشروع التخرج المنهجي الاستكشافي المتكامل (ج2)', englishName: 'Cap-Grad Project II', creditHours: 4, type: 'practical' }
      ]
    },
    'الفرقة الخامسة': {
      term1: [
        { code: 'CPE411', name: 'التطبيقات الروبوتية والتصنيع بمساعدة الحاسب CIM', englishName: 'Robotic Applications CIM', creditHours: 3, type: 'core' },
        { code: 'CPE412', name: 'مقرر اختياري (3) صيانة المنشآت والخرسانة المسلحة', englishName: 'Elective 3: Reinforced Concrete Tech', creditHours: 3, type: 'elective' },
        { code: 'HU411', name: 'التشريعات السكنية والمواصفات القياسية المصرية والأيزو', englishName: 'Legislation Standards ISO', creditHours: 2, type: 'humanities' },
        { code: 'GP411', name: 'المناقشة النهائية لمشروع التخرج المتقدم والأطروحة', englishName: 'Ultimate Capstone Defense', creditHours: 6, type: 'practical' }
      ],
      term2: [
        { code: 'CPE421', name: 'ريادة الأعمال الهندسية وقوانين العقود الفيديك', englishName: 'Engineering Contracts FIDIC', creditHours: 3, type: 'core' },
        { code: 'CPE422', name: 'التدريب العملي العسكري والميداني النهائي', englishName: 'Military & Final Field Drill', creditHours: 3, type: 'practical' }
      ]
    }
  },

  // 3. Business Administrations / Management & Commerce Profile (التجارة ومعاهد الإدارة)
  'business': {
    'الفرقة الأولى': {
      term1: [
        { code: 'ACC111', name: 'مبادئ وأصول المحاسبة المالية (1)', englishName: 'Financial Accounting I', creditHours: 3, type: 'core' },
        { code: 'MGT111', name: 'أصول ومبادئ الإدارة والمهارات التنظيمية', englishName: 'Principles of Management', creditHours: 3, type: 'core' },
        { code: 'ECO111', name: 'مبادئ علم الاقتصاد الجزئي والطلب الفردي', englishName: 'Microeconomics', creditHours: 3, type: 'core' },
        { code: 'LAW111', name: 'المدخل للعلوم القانونية والتشريعات التجارية', englishName: 'Introduction to Law', creditHours: 2, type: 'humanities' },
        { code: 'MA111', name: 'رياضيات بحوث الأعمال والتباديلات التجارية', englishName: 'Business Mathematics', creditHours: 3, type: 'core' },
        { code: 'EN111', name: 'لغة إنجليزية تخصصية للأعمال والمراسلات (1)', englishName: 'Business English I', creditHours: 2, type: 'humanities' }
      ],
      term2: [
        { code: 'ACC122', name: 'مبادئ وأصول المحاسبة المالية في الشركات (2)', englishName: 'Financial Accounting II', creditHours: 3, type: 'core' },
        { code: 'MKT122', name: 'أساسيات وإدارة التسويق في الأسواق الناشئة', englishName: 'Principles of Marketing', creditHours: 3, type: 'core' },
        { code: 'ECO122', name: 'مبادئ علم الاقتصاد الكلي والمستويات النقدية', englishName: 'Macroeconomics', creditHours: 3, type: 'core' },
        { code: 'HRM122', name: 'إدارة الموارد البشرية والوظائف والتدرج', englishName: 'Human Resource Management', creditHours: 3, type: 'core' },
        { code: 'CS122', name: 'تطبيقات الكترونية وحاسب برامج الإكسل والأوفيس', englishName: 'Computer Office Software', creditHours: 2, type: 'practical' },
        { code: 'HU122', name: 'حقوق الإنسان وقضايا الفساد والشفافية التنموية', englishName: 'Human Rights Ethics Integrity', creditHours: 2, type: 'humanities' }
      ]
    },
    'الفرقة الثانية': {
      term1: [
        { code: 'ACC211', name: 'المحاسبة المتوسطة رصد الأصول وتقييم المخازن', englishName: 'Intermediate Accounting I', creditHours: 3, type: 'core' },
        { code: 'FIN211', name: 'أصول الإدارة المالية وحساب القيمة الزمنية للنقود', englishName: 'Financial Management', creditHours: 3, type: 'core' },
        { code: 'OB212', name: 'السلوك التنظيمي في بيئة العمل المعاصرة', englishName: 'Organizational Behavior', creditHours: 3, type: 'core' },
        { code: 'ST213', name: 'الإحصاء التطبيقي واختبار الفرضيات للأعمال', englishName: 'Applied Business Statistics', creditHours: 3, type: 'core' },
        { code: 'IT214', name: 'نظم المعلومات الإدارية وتطبيقات قواعد البيانات MIS', englishName: 'Management Information Systems', creditHours: 3, type: 'core' }
      ],
      term2: [
        { code: 'ACC221', name: 'محاسبة التكاليف الصناعية والتشغيل الإجمالي', englishName: 'Corporate Cost Accounting', creditHours: 3, type: 'core' },
        { code: 'ACC222', name: 'محاسبة الشركات التجارية والاعتمادات البنكية', englishName: 'Partnership & Corp Accounting', creditHours: 3, type: 'core' },
        { code: 'FIN223', name: 'بورصات الأسواق والأوراق المالية والتجارة النقدية', englishName: 'Investment & Securities Portfolios', creditHours: 3, type: 'core' },
        { code: 'MIS224', name: 'إدارة العمليات والإنتاج ونظام المردات الصناعي', englishName: 'Operations & Supply Chain Management', creditHours: 3, type: 'core' },
        { code: 'HU225', name: 'الكتابة الإدارية وإبرام الاتفاقات والمراسلات التجارية', englishName: 'Business Communications & Reports', creditHours: 2, type: 'humanities' }
      ]
    },
    'الفرقة الثالثة': {
      term1: [
        { code: 'ACC311', name: 'المحاسبة الإدارية الحديثة وصناعة أجهزة القرار', englishName: 'Managerial Accounting Systems', creditHours: 3, type: 'core' },
        { code: 'MKT312', name: 'بحوث التسويق وسلوك المستهلك والتنقيب الميداني', englishName: 'Marketing Research & Insights', creditHours: 3, type: 'core' },
        { code: 'MGT313', name: 'إدارة المشروعات والواجبات وإسناد المهام والمتابعة', englishName: 'Business Project Management', creditHours: 3, type: 'core' },
        { code: 'ACC314', name: 'نظم المعلومات المحاسبية السحابية وحماية الحسابات', englishName: 'Accounting Information Systems Cloud', creditHours: 3, type: 'practical' },
        { code: 'ECO315', name: 'اقتصاديات التمويل والعجز المالي والتنظيم الميزاني', englishName: 'Public Finance Economics', creditHours: 3, type: 'core' }
      ],
      term2: [
        { code: 'AUD321', name: 'أصول المراجعة الداخلية والحوكمة والرقابة المالية', englishName: 'Auditing & Corporate Governance', creditHours: 3, type: 'core' },
        { code: 'TAX322', name: 'المحاسبة الضريبية وتشريعات الضرائب المصرية المعتمدة', englishName: 'Taxation Accounting Regulations', creditHours: 3, type: 'core' },
        { code: 'ECM323', name: 'تطبيقات التجارة الإلكترونية والتسويق الرقمي الحديث', englishName: 'E-Commerce & Digital Marketing', creditHours: 3, type: 'core' },
        { code: 'MGT324', name: 'إدارة الجودة الشاملة للمؤسسات وسلسلة التوريد لوائح', englishName: 'Total Quality Management TQM', creditHours: 3, type: 'elective' },
        { code: 'TR321', name: 'التدريب الصيفي ورصد كراسة اليوميات بالشركات المساهمة', englishName: 'Corporate Summer Internship', creditHours: 2, type: 'practical' }
      ]
    },
    'الفرقة الرابعة': {
      term1: [
        { code: 'MGT411', name: 'الإدارة الاستراتيجية وصياغة الرؤى البعيدة للمؤسسة', englishName: 'Strategic Corporate Management', creditHours: 3, type: 'core' },
        { code: 'ACC412', name: 'المراجعة المتقدمة والتدقيق والتسقيط الحسابي', englishName: 'Advanced Auditing Verification', creditHours: 3, type: 'core' },
        { code: 'ACC413', name: 'المشاريع والمبادرات ودراسات الجدوى التطبيقية', englishName: 'Project Feasibility Analysis', creditHours: 3, type: 'core' },
        { code: 'MGT414', name: 'إدارة سلاسل التوريد واللوجستيات المتقدمة ونظم النقل', englishName: 'Supply Chains Logistics', creditHours: 3, type: 'core' },
        { code: 'GP411', name: 'بحث التخرج والتقارير المالية التحليلية وتنمية الإدارة (ج1)', englishName: 'Bachelor Dissertation Projects I', creditHours: 3, type: 'practical' }
      ],
      term2: [
        { code: 'ACC421', name: 'المحاسبة الحكومية والقومية والرقابة على المال العام', englishName: 'Governmental & National Accounting', creditHours: 3, type: 'core' },
        { code: 'ENT422', name: 'ريادة الأعمال وسلوك إنشاء الشركات الصغيرة وتمويلها', englishName: 'Small Business Entrepreneurship', creditHours: 3, type: 'core' },
        { code: 'MGT423', name: 'إدارة المخاطر والتنبؤ بالأزمات وحساب السيولة البنكية', englishName: 'Risk Management Forecasting', creditHours: 3, type: 'elective' },
        { code: 'GP422', name: 'تقرير التخرج الأكاديمي النهائي والمناقشة والتقييم', englishName: 'Bachelor Dissertation Defense II', creditHours: 3, type: 'practical' }
      ]
    }
  },

  // 4. Medicine Faculty Profile (الطب البشري - 4 Years listed with comprehensive clinical rotations)
  'medicine': {
    'الفرقة الأولى': {
      term1: [
        { code: 'MED111', name: 'التشريح الآدمي ووظائف الأعضاء (1) - الأنسجة والخلية', englishName: 'Anatomy & Physiology I', creditHours: 4, type: 'core' },
        { code: 'MED112', name: 'علم الأنسجة والطب المجهري (Histology)', englishName: 'Medical Histology', creditHours: 3, type: 'core' },
        { code: 'MED113', name: 'الكيمياء الحيوية الطبية الحيوية', englishName: 'Medical Biochemistry I', creditHours: 3, type: 'core' },
        { code: 'MED114', name: 'بيولوجيا الخلية الطبية والوراثة البشرية', englishName: 'Medical Cell Biology & Genetics', creditHours: 3, type: 'core' },
        { code: 'HU111', name: 'المصطلحات الطبية المتخصصة واللغة الإنكليزية', englishName: 'Medical Terminology', creditHours: 2, type: 'humanities' }
      ],
      term2: [
        { code: 'MED121', name: 'تشريح متقدم وعلم وظائف الأعضاء (2)-الجهاز الهضمي', englishName: 'Anatomy & Physiology II', creditHours: 4, type: 'core' },
        { code: 'MED122', name: 'علم المناعة والمايكروبيولوجيا الطبية الأساسية', englishName: 'Basic Immunology & Microbiology', creditHours: 3, type: 'core' },
        { code: 'MED123', name: 'علم وظائف الهرمونات والتمثيل الغذائي الكيميائي', englishName: 'Metabolism & Endocrinology', creditHours: 3, type: 'core' },
        { code: 'HU122', name: 'أخلاقيات المهن الطبية وقضايا مجتمعية معاصرة', englishName: 'Medical Ethics & Society', creditHours: 2, type: 'humanities' }
      ]
    },
    'الفرقة الثانية': {
      term1: [
        { code: 'MED211', name: 'علم الأمراض العام والتحول النسيجي (Pathology)', englishName: 'General Pathology', creditHours: 4, type: 'core' },
        { code: 'MED212', name: 'علم الأدوية وميكانيكية الامتصاص (Pharmacology)', englishName: 'General Pharmacology', creditHours: 4, type: 'core' },
        { code: 'MED213', name: 'علم الطفيليات الطبية والحشرات الطفيلية', englishName: 'Medical Parasitology', creditHours: 3, type: 'core' },
        { code: 'MED214', name: 'المهارات السريرية الأولية والتواصل الطبي الفعال', englishName: 'Clinical Communication Skills', creditHours: 2, type: 'practical' }
      ],
      term2: [
        { code: 'MED221', name: 'علم الأمراض السريري والتشخيص المعملي المتكامِل', englishName: 'Systemic Pathology', creditHours: 4, type: 'core' },
        { code: 'MED222', name: 'علم الأدوية الإكلينيكي والمضادات الحيوية الفعالة', englishName: 'Clinical Pharmacology', creditHours: 3, type: 'core' },
        { code: 'MED223', name: 'علم الأوبئة العامة والطب الوقائي والبيئي', englishName: 'Epidemiology & Public Health', creditHours: 3, type: 'core' },
        { code: 'MED224', name: 'المهارات السريرية التمهيدية وفحص المريض الكلي', englishName: 'Introductory OSCE Practice', creditHours: 2, type: 'practical' }
      ]
    },
    'الفرقة الثالثة': {
      term1: [
        { code: 'MED311', name: 'مبادئ وأصول طب الباطنة العام وتفرعه الإكلينيكي', englishName: 'Internal Medicine Basics', creditHours: 5, type: 'core' },
        { code: 'MED312', name: 'الجراحة العامة الأساسية وعمليات التدخل الجراحي الطبيعي', englishName: 'General Surgery Principles', creditHours: 5, type: 'core' },
        { code: 'MED313', name: 'المهارات السريرية المتقدمة لطب الباطنة والجراحة الأولية', englishName: 'Clinical Rotation Basics', creditHours: 3, type: 'practical' },
        { code: 'MED314', name: 'علم الأشعة والتشخيص بالتصوير الطبي السونار', englishName: 'Radiology & Medical Imaging', creditHours: 3, type: 'core' }
      ],
      term2: [
        { code: 'MED321', name: 'الطب الشرعي وعلم السموم الإكلينيكي وتحديد الوفاة', englishName: 'Forensic Medicine & Toxicology', creditHours: 4, type: 'core' },
        { code: 'MED322', name: 'الصحة النفسية وطب النفس السلوكي الإنساني', englishName: 'Psychiatry & Behavioral Sciences', creditHours: 3, type: 'core' },
        { code: 'MED323', name: 'الإحصاء الحيوي الطبي ومناهج البحث العلمي بالصحة', englishName: 'Biostatistics & Research Methods', creditHours: 3, type: 'core' },
        { code: 'MED324', name: 'الممارسة الإكلينيكية والطب السلوكي بالمسشفيات الجامعية', englishName: 'Clinical Rotation OSCE', creditHours: 3, type: 'practical' }
      ]
    },
    'الفرقة الرابعة': {
      term1: [
        { code: 'MED411', name: 'طب الأطفال وأمراض النمو والخدج والتحصينات', englishName: 'Pediatrics Core', creditHours: 5, type: 'core' },
        { code: 'MED412', name: 'أمراض النساء والتوليد الإكلينيكية المتكاملة', englishName: 'Obstetrics & Gynecology', creditHours: 5, type: 'core' },
        { code: 'MED413', name: 'طب الطوارئ والحالات الحرجة وعناية الصدمات الإنعاشية', englishName: 'Emergency Medicine', creditHours: 3, type: 'core' },
        { code: 'MED414', name: 'التدريب الإكلينيكي الطبي المتقدم بالعيادات الخارجية', englishName: 'Advanced Clinical Rotation I', creditHours: 4, type: 'practical' }
      ],
      term2: [
        { code: 'MED421', name: 'الجراحات التخصصية الدقيقة والعيون والأنف والأذن والحنجرة', englishName: 'Specialized Surgeries & Ophthalmology & ENT', creditHours: 5, type: 'core' },
        { code: 'MED422', name: 'طب التخدير والعناية المركزة والإفاقة التامة', englishName: 'Anesthesiology & ICU', creditHours: 3, type: 'core' },
        { code: 'MED423', name: 'طب المجتمع والصناعات والصحة المهنية الشاملة', englishName: 'Community & Occupational Medicine', creditHours: 3, type: 'core' },
        { code: 'GP424', name: 'التدريب الكلي والمناقشة النهائية والتقييم السريري الشامل', englishName: 'Ultimate OSCE Rotation II', creditHours: 4, type: 'practical' }
      ]
    }
  },

  // 5. Pharmacy Profile (الصيدلة والتصنيع الدوائي)
  'pharmacy': {
    'الفرقة الأولى': {
      term1: [
        { code: 'PHA111', name: 'كيمياء عضوية صيدلية (1) - الأروماتية والأليفاتية', englishName: 'Organic Chemistry I', creditHours: 3, type: 'core' },
        { code: 'PHA112', name: 'نباتات طبية وعقاقير أساسية وتصنيف الخلايا النباتية', englishName: 'Pharmacognosy I', creditHours: 3, type: 'core' },
        { code: 'PHA113', name: 'صيدلة فيزيائية أساسية وتطبيقات توازن السوائل', englishName: 'Physical Pharmacy', creditHours: 3, type: 'core' },
        { code: 'PHA114', name: 'الكيمياء العامة وغير العضوية وتطبيقات الصيدلة', englishName: 'General Chemistry', creditHours: 3, type: 'core' },
        { code: 'MA111', name: 'رياضيات عامة وإحصاء لقطاع المصانع والصيدلة', englishName: 'Biostatistics', creditHours: 2, type: 'humanities' }
      ],
      term2: [
        { code: 'PHA121', name: 'كيمياء عضوية صيدلية (2) - المركبات الحلقية', englishName: 'Organic Chemistry II', creditHours: 3, type: 'core' },
        { code: 'PHA122', name: 'عقاقير طبية ومكونات طبيعية للمستخلصات الفعالة', englishName: 'Pharmacognosy II', creditHours: 3, type: 'core' },
        { code: 'PHA123', name: 'صيدلانيات وتصميم الأشكال الصيدلية والتحاميل والشراب', englishName: 'Pharmaceutics I', creditHours: 3, type: 'core' },
        { code: 'PHA124', name: 'تشريح ووظائف الأعضاء للإنسان والتناسق العصبي', englishName: 'Human Anatomy & Physiology', creditHours: 3, type: 'core' },
        { code: 'HU122', name: 'حقوق الإنسان والتشريعات الصيدلية الدستورية', englishName: 'Human Rights', creditHours: 2, type: 'humanities' }
      ]
    },
    'الفرقة الثانية': {
      term1: [
        { code: 'PHA211', name: 'صيدلانيات وصناعة الأدوية وبناء المراهم والمستحلبات (2)', englishName: 'Pharmaceutics II', creditHours: 3, type: 'core' },
        { code: 'PHA212', name: 'كيمياء تحليلية صيدلية ومعايرة الأكسدة والاختزال', englishName: 'Analytical Chemistry', creditHours: 3, type: 'core' },
        { code: 'PHA213', name: 'علم الكائنات الدقيقة والميكروبيولوجيا العامة والتعقيم', englishName: 'Microbiology', creditHours: 3, type: 'core' },
        { code: 'PHA214', name: 'كيمياء حيوية طبية وفسيولوجيا الجينات والإنزيمات', englishName: 'Biochemistry I', creditHours: 3, type: 'core' }
      ],
      term2: [
        { code: 'PHA221', name: 'صيدلة صناعية وتصميم المصانع والآلات اللوحية الفعالة', englishName: 'Industrial Pharmacy I', creditHours: 3, type: 'core' },
        { code: 'PHA222', name: 'كيمياء حيوية إكلينيكية ورصد دلالات الأورام والأمراض', englishName: 'Clinical Biochemistry', creditHours: 3, type: 'core' },
        { code: 'PHA223', name: 'علم الأدوية وأثر العلاج بالجسم للمستقبلات (1)', englishName: 'Pharmacology I', creditHours: 3, type: 'core' },
        { code: 'PHA224', name: 'كيمياء الصيدلة والميكانيكا والتعديلات الهيكلية', englishName: 'Medicinal Chemistry I', creditHours: 3, type: 'core' }
      ]
    },
    'الفرقة الثالثة': {
      term1: [
        { code: 'PHA311', name: 'كيمياء طبية متقدمة وتصنيع كيميائي جزيئي (2)', englishName: 'Medicinal Chemistry II', creditHours: 3, type: 'core' },
        { code: 'PHA312', name: 'علم الأدوية للجهاز الدوري والقلب ومثبطات الهرمونات', englishName: 'Pharmacology II', creditHours: 3, type: 'core' },
        { code: 'PHA313', name: 'الصيدلة الإكلينيكية وتطبيقات الرعاية الطبية بالمشافي', englishName: 'Clinical Pharmacy I', creditHours: 3, type: 'core' },
        { code: 'PHA314', name: 'علم السموم الشامل والتحليل الجنائي للسموم والكشف', englishName: 'Toxicology', creditHours: 3, type: 'core' }
      ],
      term2: [
        { code: 'PHA321', name: 'علم التصنيع الحيوي والتكنولوجيا الحيوية الصيدلية المبتكرة', englishName: 'Biotechnology', creditHours: 3, type: 'core' },
        { code: 'PHA322', name: 'صيدلانيات حيوية وحركية الدواء وتأثير الامتصاص', englishName: 'Pharmacokinetics', creditHours: 3, type: 'core' },
        { code: 'PHA323', name: 'صيدلة المستشفيات والتفاعلات التبادلية والوصفات الطبية', englishName: 'Hospital Pharmacy', creditHours: 3, type: 'core' },
        { code: 'TR321', name: 'التدريب العملي الصيفي بالصيدليات المجتمعية المفتوحة', englishName: 'Summer Pharmacy Training', creditHours: 2, type: 'practical' }
      ]
    },
    'الفرقة الرابعة': {
      term1: [
        { code: 'PHA411', name: 'العلاجيات الإكلينيكية والبروتوكول العلاجي للأمراض (1)', englishName: 'Clinical Therapeutics I', creditHours: 3, type: 'core' },
        { code: 'PHA412', name: 'الصيدلة الجينية وربط الجرعات الدوائية بتقارير الجينوم', englishName: 'Pharmacogenomics', creditHours: 3, type: 'core' },
        { code: 'PHA413', name: 'تسويق واقتصاديات الدواء صيدلياً وصناعة القرار المالي', englishName: 'Pharmacoeconomics', creditHours: 3, type: 'core' },
        { code: 'PHA414', name: 'أبحاث تصميم الأدوية بمساعدة الحاسب والنمذجة جزيئيا', englishName: 'AI Drug Design', creditHours: 3, type: 'practical' }
      ],
      term2: [
        { code: 'PHA421', name: 'تفتيش وتحليل مستحضرات التجميل والأغذية والمكملات الحيوية', englishName: 'Cosmetics & Food Analysis', creditHours: 3, type: 'core' },
        { code: 'PHA422', name: 'التشريعات الصيدلية وآداب المهنة المصرية والقوانين', englishName: 'Pharmacy Law & Ethics', creditHours: 2, type: 'humanities' },
        { code: 'PHA423', name: 'الصيدلة المجتمعية وإدراة المشاريع الصيدلية وسلسلة الدعم', englishName: 'Community Pharmacy Management', creditHours: 3, type: 'elective' },
        { code: 'GP424', name: 'موضوع البحث والتقييم الختامي والأطروحة المهنية المصغرة', englishName: 'Pharmacy Research & Defense', creditHours: 4, type: 'practical' }
      ]
    }
  }
};

export function filterSubjectsForDepartment(subjects: CourseSubject[], college: string, department: string): CourseSubject[] {
  if (!department || department === 'عام' || department === 'جينرال') {
    return subjects;
  }

  const deptLower = department.toLowerCase();
  const isCS = deptLower.includes('علوم الحاسب') || deptLower.includes('computer science');
  const isIS = deptLower.includes('نظم المعلومات') || deptLower.includes('information systems');
  const isAI = deptLower.includes('الذكاء الاصطناعي') || deptLower.includes('artificial intelligence');
  const isSWE = deptLower.includes('برمجيات') || deptLower.includes('software engineering') || deptLower.includes('swe');
  const isIT = deptLower.includes('تكنولوجيا المعلومات') || deptLower.includes('information technology');
  const isCyb = deptLower.includes('الأمن السيبراني') || deptLower.includes('cybersecurity') || deptLower.includes('cyber');

  return subjects.filter(subj => {
    const code = subj.code.toUpperCase();
    
    // Non-computing courses are always shown
    const isGeneralSci = code.startsWith('MA') || code.startsWith('PH') || code.startsWith('EL') || 
                         code.startsWith('ST') || code.startsWith('EN') || code.startsWith('HR') || 
                         code.startsWith('HU') || code.startsWith('ENV') || code.startsWith('GEN') || code.startsWith('TR');
    if (isGeneralSci) return true;

    // Foundation computer science courses are shown to everyone
    const isFoundationalCS = code === 'CS111' || code === 'CS112' || code === 'CS122' || code === 'CS211' || code === 'CS222';
    if (isFoundationalCS) return true;

    if (isCS) {
      // CS sees CS, not IS or AI
      return code.startsWith('CS') && !code.startsWith('IS') && !code.startsWith('AI');
    }
    if (isIS) {
      // IS sees IS
      return code.startsWith('IS') || code === 'CS312' || code === 'CS221' || code === 'CS224' || code === 'CS225' || code === 'IS221' || code === 'IS212';
    }
    if (isAI) {
      // AI sees AI
      return code.startsWith('AI') || code === 'CS311' || code === 'CS224' || code === 'CS223' || code === 'AI311' || code === 'AI322' || code === 'AI412' || code === 'AI421' || code === 'AI422';
    }
    if (isSWE) {
      // SWE sees CS/SWE, not IS or AI
      return code.startsWith('CS') && !code.startsWith('IS') && !code.startsWith('AI');
    }
    if (isIT) {
      // IT sees CS & Network
      return code.startsWith('CS') || code.startsWith('IT') || code === 'CS225' || code === 'CS321';
    }
    if (isCyb) {
      // Cyt/Network
      return code === 'CS321' || code.startsWith('CS') && !code.startsWith('AI');
    }

    return true;
  });
}

/**
 * Custom function to match and deliver a gorgeous, custom curriculum list formatted specifically
 * based on selected College/Institute name and division criteria, using AI or beautiful fallbacks.
 */
export function getCollegeCurriculum(college: string, department: string = 'عام'): CollegeCurriculum {
  const normCollege = college.toLowerCase();
  let rawCurr: CollegeCurriculum;
  
  // 1. Identify Profile
  if (normCollege.includes('حاسب') || normCollege.includes('ذكاء') || normCollege.includes('information') || normCollege.includes('computer') || normCollege.includes('cs') || normCollege.includes('is') || normCollege.includes('برمجيات')) {
    rawCurr = GENERAL_CURRICULUM_DATA['computers_and_artificial_intelligence'];
  } else if (normCollege.includes('هندس') || normCollege.includes('عمار') || normCollege.includes('تكنولو') || normCollege.includes('طيران') || normCollege.includes('engineering') || normCollege.includes('العبور العالي للهندسة')) {
    rawCurr = GENERAL_CURRICULUM_DATA['engineering'];
  } else if (normCollege.includes('تجار') || normCollege.includes('إدار') || normCollege.includes('إدارة') || normCollege.includes('محاسب') || normCollege.includes('نظم معلومات إدارية') || normCollege.includes('commerce') || normCollege.includes('business')) {
    rawCurr = GENERAL_CURRICULUM_DATA['business'];
  } else if (normCollege.includes('طب بشر') || normCollege.includes('الطب البشر') || normCollege.includes('medicine') || normCollege.includes('medical')) {
    rawCurr = GENERAL_CURRICULUM_DATA['medicine'];
  } else if (normCollege.includes('صيدل') || normCollege.includes('pharmacy')) {
    rawCurr = GENERAL_CURRICULUM_DATA['pharmacy'];
  } else {
    // 4. Default Fallback Generator for Medical or Sciences or other general courses
    const defaultSubjectsTerm1: CourseSubject[] = [
      { code: 'GEN101', name: 'المدخل التخصصي الحديث ومجالاته العامة', englishName: 'General Introductory Discipline', creditHours: 3, type: 'core' },
      { code: 'GEN102', name: 'مناهج البحث الأكاديمي والتحليل العلمي', englishName: 'Academic Research & Evaluation', creditHours: 3, type: 'core' },
      { code: 'MA103', name: 'الإحصاء التطبيقي الرياضي المنهجي لقطاع التخصص', englishName: 'Applied Introductory Mathematics', creditHours: 3, type: 'core' },
      { code: 'EN104', name: 'اللغة الإنجليزية الأكاديمية والمفردات المعتمدة', englishName: 'Academic English Term I', creditHours: 2, type: 'humanities' },
      { code: 'HR105', name: 'حقوق الإنسان والميثاق الأخلاقي للكلية', englishName: 'Human Rights & University Charter', creditHours: 2, type: 'humanities' }
    ];

    const defaultSubjectsTerm2: CourseSubject[] = [
      { code: 'GEN201', name: 'تكنولوجيا المعلومات والكمبيوتر بالتطبيقات العلمية', englishName: 'IT Applications & Automation', creditHours: 3, type: 'core' },
      { code: 'GEN202', name: 'مبادئ وأساليب التواصل العلمي والكتابة', englishName: 'Scientific Communications II', creditHours: 2, type: 'humanities' },
      { code: 'GEN203', name: 'مقرر ريادة الأعمال وحاضنات الكليات المصغرة', englishName: 'Introduction to Entrepreneurship', creditHours: 3, type: 'core' },
      { code: 'GEN204', name: 'دراسات بيئية وقضايا اجتماعية حيوية بوزارة التربية', englishName: 'Environmental Issues & Geography', creditHours: 2, type: 'humanities' }
    ];

    rawCurr = {
      'الفرقة الأولى': { term1: defaultSubjectsTerm1, term2: defaultSubjectsTerm2 },
      'الفرقة الثانية': { 
        term1: defaultSubjectsTerm1.map(s => ({ ...s, code: s.code.replace('10', '21'), name: s.name.replace('الأولى', 'المتقدمة') })),
        term2: defaultSubjectsTerm2.map(s => ({ ...s, code: s.code.replace('20', '22'), name: s.name + ' - مستوى ب' }))
      },
      'الفرقة الثالثة': { 
        term1: defaultSubjectsTerm1.map(s => ({ ...s, code: s.code.replace('10', '31'), name: 'تطبيقات تخصصية في ' + s.name })),
        term2: defaultSubjectsTerm2.map(s => ({ ...s, code: s.code.replace('20', '32'), name: s.name + ' - حلقة بحث متقدم' }))
      },
      'الفرقة الرابعة': { 
        term1: defaultSubjectsTerm1.map(s => ({ ...s, code: s.code.replace('10', '41'), name: 'مواضيع متقدمة ونظم ' + s.name })),
        term2: [
          { code: 'GP499', name: 'مشروع التخرج والتقييم الأكاديمي الختامي', englishName: 'Graduation Capstone Report', creditHours: 6, type: 'practical' },
          { code: 'ENV401', name: 'المهارات القيادية المعاصرة والتنمية المستدامة بأفريقيا', englishName: 'Leadership & Sustainable Development', creditHours: 2, type: 'humanities' }
        ]
      }
    };
  }

  // Clone with filtered courses
  const filteredCurr: CollegeCurriculum = {};
  for (const year of Object.keys(rawCurr)) {
    filteredCurr[year] = {
      term1: filterSubjectsForDepartment(rawCurr[year].term1, college, department),
      term2: filterSubjectsForDepartment(rawCurr[year].term2, college, department)
    };
  }

  return filteredCurr;
}
