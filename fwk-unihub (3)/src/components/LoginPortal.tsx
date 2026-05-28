/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Student } from '../types';
import { ShieldCheck, GraduationCap, ArrowRight, UserCheck, KeyRound, Eye, EyeOff, HelpCircle, ArrowLeft, Sparkles, Globe } from 'lucide-react';
import { EGYPTIAN_INSTITUTIONS, INSTITUTION_CATEGORIES, getDepartmentsForCollege, getCoursesForCollege } from '../data/egyptianUniversities';

import { AnimatePresence, motion } from 'motion/react';

// Static assets declarations as paths to support direct runtime delivery & bypass TS asset-compilation strictness
const bachelorsImg = "/src/assets/images/unihub_bachelors_1779707554348.png";
const postgradImg = "/src/assets/images/unihub_postgrad_1779707573789.png";
const doctorImg = "/src/assets/images/unihub_doctor_1779707596281.png";
const taImg = "/src/assets/images/unihub_ta_1779707614999.png";

interface LoginPortalProps {
  onLoginSuccess: (student: Student, committeeData: any) => void;
  lang?: 'ar' | 'en';
  toggleLang?: () => void;
}

interface SavedUser extends Student {
  password?: string;
  securityQuestion?: string;
  securityAnswer?: string;
}

// Using the comprehensive imports from egyptianUniversities data file Instead of inline lists.

const portalTranslations = {
  ar: {
    loginTitle: 'تسجيل الدخول الآمن',
    loginSubtitle: 'أدخل الكود الأكاديمي أو الرقم القومي مع كلمة المرور لفتح غرف البوابة الموحدة',
    chooseRoleLabel: 'اختر نوع هويتك لتغيير الثيم الأكاديمي ولون الواجهة:',
    roleBachelors: 'طالب بكالوريوس',
    rolePostgrad: 'دراسات عليا',
    roleDoctor: 'عضو هيئة تدريس',
    roleTA: 'معيد بمقرر',
    prefillAhham: 'تسجيل دخول سريع لـ "الطالب المعتمد" (مثال)',
    academicLabel: 'الكود الأكاديمي أو الرقم القومي الموحد',
    academicPlaceholder: 'أدخل الرقم الأكاديمي (مثال: 123456)',
    passwordLabel: 'كلمة المرور الشخصية المتكاملة',
    passwordPlaceholder: 'أدخل كلمة المرور الخاصة بك',
    rememberMe: 'تذكر معلومات الدخول الأكاديمية على المتصفح',
    forgotPassword: 'هل نسيت كلمة المرور؟ استعادة فورية للحساب 🔑',
    loginBtn: 'تسجيل الدخول الآمن للمنصة 🔒',
    noAccount: 'ليس لديك حساب جامعي مسجل؟ انقر هنا لإنشاء حساب أكاديمي جديد 🎓',
    
    // Register role select
    registerMainTitle: 'إنشاء حساب أكاديمي موحد - صرح بوابتك',
    registerSubtitle: 'اختر نوع الحساب الذي تود تسجيله، يرجى ملء البيانات بدقة بالغة تحت رقابة شؤون الطلاب والمجتمع الأكاديمي',
    registerProf: 'بوابة المدرس وأعضاء هيئة التدريس',
    registerTA: 'بوابة الهيئة الأكاديمية المعاونة والمعيدين',
    registerPostgrad: 'بوابة طلبة الماجستير والدراسات العليا',
    registerBachelors: 'بوابة طلبة مرحلة البكالوريوس والليسانس',
    continueBtn: 'المتابعة وملء البيانات الأكاديمية ↩️',
    changeRole: '↩️ تغيير نوع الحساب الرئيسي',
    selectedRole: 'نوع الحساب المحدد: ',
    registerHeader: 'تسجيل حساب جديد - ',
    
    // Grid labels
    fullNameLabel: 'الاسم الكامل للطالب (رباعياً باللغة العربية شريطة التوافق)',
    fullNameLabelEn: 'Full name (Quadruple name in English letters only)',
    academicIdLabel: 'الرقم الأكاديمي المعتمد (student ID)',
    academicIdLabelEn: 'Academic ID number (student ID)',
    nationalIdLabel: 'الرقم القومي للطالب (14 رقم بالكامل)',
    nationalIdLabelEn: 'National ID card (14 digits) or finance code',
    instLabel: 'تصنيف ونوع المؤسسة التعليمية',
    univLabel: 'الوزارة والجامعة الشريكة',
    levelLabel: 'الفرقة أو السنة الدراسية المحددة باللائحة الدراسية',
    levelLabelDoctor: 'الدرجة واللقب العلمي للأستاذ',
    levelLabelTA: 'المسمى الوظيفي المعتمد للمعيد',
    deptLabel: 'اسم القسم الأكاديمي المعتمد بالكلية',
    trackLabel: 'مسار التخصص العلمي (جينيرال / كريديت)',
    courseLabel: 'المقرر الدراسي الأساسي المعين لتدريسه',
    coursePlaceholder: 'مثال: هياكل البيانات وتحليل الخوارزميات',
    customCourseLabel: 'اسم المادة الدراسية المخصصة',
    passwordRegLabel: 'كلمة السر الموحدة المعتمدة للحساب',
    confirmPasswordRegLabel: 'إعادة تدوين كلمة السر للتأكيد والمطابقة',
    securityQuestionLabel: 'سؤال اختيار الاستعادة الآمن في حال نسيان الرقم السري',
    securityAnswerLabel: 'إجابة سؤال الاستعادة (يرجى تذكرها بدقة)',
    registerSubmitBtn: 'إنشاء وحفظ الحساب وتنشيط البصمة 🎓',
    haveAccount: 'لديك حساب مسجل بالفعل؟ تسجيل الدخول مباشرة للبوابة الموحدة',
    backBtn: 'العودة للخلف',
    
    // Recovery
    recoverTitle: 'استعادة الحساب الآمن الموحد',
    recoverDesc: 'أدخل الرقم الأكاديمي وسؤال الأمان الموثق لإعادة تعيين كلمة مرور جديدة من خادم البوابة المتكاملة',
    recoverNewPass: 'كلمة السر الجديدة تماماً للحساب الأكاديمي',
    recoverConfirmPass: 'إعادة تدوين كلمة السر الجديدة للمطابقة',
    recoverBtn: 'تحديث كلمة المرور والدخول الآمن فوراً 🛡️',
  },
  en: {
    loginTitle: 'Secure Academic Login',
    loginSubtitle: 'Enter your Academic ID or National ID with your password to access your portal space',
    chooseRoleLabel: 'Select your account role to adjust the workspace theme color:',
    roleBachelors: 'Bachelor Student',
    rolePostgrad: 'Postgraduate Student',
    roleDoctor: 'Faculty Member',
    roleTA: 'Teaching Assistant',
    prefillAhham: 'Quick Login for "Verified Student" (Demo)',
    academicLabel: 'Academic ID or Unified National Identity',
    academicPlaceholder: 'Enter Academic ID (e.g., 123456)',
    passwordLabel: 'Personal Unified Secure Password',
    passwordPlaceholder: 'Enter your secure password',
    rememberMe: 'Remember academic credentials on this browser',
    forgotPassword: 'Forgot password? Instantly recover your account 🔑',
    loginBtn: 'Secure Login to Platform 🔒',
    noAccount: 'Do not have an academic account? Click here to register a new account 🎓',
    
    // Register role select
    registerMainTitle: 'Create Unified Academic Account',
    registerSubtitle: 'Choose the type of account you wish to register. Please enter your authentic details carefully under student affairs records.',
    registerProf: 'Professor & Faculty Portal',
    registerTA: 'Teaching Assistant (TA) & Associates Desk',
    registerPostgrad: 'Master & PhD Research Scholar Portal',
    registerBachelors: 'Undergraduate Bachelor Student Desktop',
    continueBtn: 'Continue with Academic Form Fields ↩',
    changeRole: '↩️ Change Principal Role',
    selectedRole: 'Selected Account Role: ',
    registerHeader: 'Register New Account - ',
    
    // Grid labels
    fullNameLabel: 'Full Name (In Arabic script only)',
    fullNameLabelEn: 'Full Name (Quadruple name in English letters only)',
    academicIdLabel: 'Certified Academic ID number (student ID)',
    academicIdLabelEn: 'Academic ID number (student ID)',
    nationalIdLabel: 'Unified National ID (strictly 14 digits)',
    nationalIdLabelEn: 'Unified National ID (strictly 14 digits) or finance code',
    instLabel: 'Educational Institution Type',
    univLabel: 'Partner Ministry & University',
    levelLabel: 'Study Level or Academic Class Year',
    levelLabelDoctor: 'Professor Title & Ranking Level',
    levelLabelTA: 'Teaching Assistant Employment Title',
    deptLabel: 'Certified Academic Department Title',
    trackLabel: 'Specialization Track (General / Credit)',
    courseLabel: 'Course Subject Title you lead and explain',
    coursePlaceholder: 'Example: Operating Systems & Algorithms',
    customCourseLabel: 'Custom Course/Subject Title',
    passwordRegLabel: 'Unified App Password for authorization',
    confirmPasswordRegLabel: 'Re-enter App Password for correctness & parity',
    securityQuestionLabel: 'Security Question to restore your secure passcode',
    securityAnswerLabel: 'Security Recovery Response (retain carefully)',
    registerSubmitBtn: 'Register Account & Activate Identity Key 🎓',
    haveAccount: 'Already have an academic account? Access secure login directly',
    backBtn: 'Back',
    
    // Recovery
    recoverTitle: 'Secure Account Recovery Portal',
    recoverDesc: 'Provide your certified Academic ID and correct safety questions responses to override credentials',
    recoverNewPass: 'Entirely New Secure Academic Password',
    recoverConfirmPass: 'Re-type New Secure Password for parity mapping',
    recoverBtn: 'Update Credentials and Secure Sign-in 🛡️',
  }
};

export default function LoginPortal({ onLoginSuccess, lang = 'ar', toggleLang }: LoginPortalProps) {
  const getCategoryLabel = (id: string, fallback: string) => {
    if (lang === 'ar') {
      return fallback;
    }
    switch (id) {
      case 'governmental':
        return 'Governmental Universities (28 Universities)';
      case 'private':
        return 'Private Universities (34 Universities)';
      case 'national_intl':
        return 'National & International Universities (32 Universities)';
      case 'technological':
        return 'Governmental Technological Universities (10 Universities)';
      case 'high_institutes':
        return 'Accredited High Private Institutes (206 Institutes)';
      default:
        return fallback;
    }
  };

  // Modes: 'login' | 'register' | 'recover'
  const [formMode, setFormMode] = useState<'login' | 'register' | 'recover'>('login');

  // Registration Role State
  const [role, setRole] = useState<'student_bachelors' | 'student_postgrad' | 'doctor' | 'teaching_assistant'>('student_bachelors');
  const [isRoleChosen, setIsRoleChosen] = useState(false);

  React.useEffect(() => {
    if (formMode !== 'register') {
      setIsRoleChosen(false);
    }
  }, [formMode]);

  // State hooks for searchable selectors
  const [instCategory, setInstCategory] = useState<'governmental' | 'private' | 'national_intl' | 'technological' | 'high_institutes'>('governmental');
  const [selectedUniv, setSelectedUniv] = useState('جامعة المنوفية');
  const [selectedCollegeName, setSelectedCollegeName] = useState('كلية الحاسبات والمعلومات');
  const [univSearch, setUnivSearch] = useState('');
  const [collegeSearch, setCollegeSearch] = useState('');
  const [showUnivMenu, setShowUnivMenu] = useState(false);
  const [showCollegeMenu, setShowCollegeMenu] = useState(false);
  const [specTrack, setSpecTrack] = useState<'جينيرال' | 'كريديت'>('جينيرال');

  // Input states
  const [name, setName] = useState('');
  const [academicId, setAcademicId] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [college, setCollege] = useState('كلية الحاسبات والمعلومات - جامعة المنوفية');
  const [department, setDepartment] = useState('');
  const [academyLevel, setAcademyLevel] = useState('السنة الثالثة');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [securityQuestion, setSecurityQuestion] = useState('ما هي مدينتك المفضلة التي تحب زيارتها؟');
  const [securityAnswer, setSecurityAnswer] = useState('');

  // Faculty course specializations
  const [facultyCourses, setFacultyCourses] = useState<string[]>([]);
  const [selectedFacultySubject, setSelectedFacultySubject] = useState('الذكاء الاصطناعي وهندسة المعرفة');
  const [customFacultySubject, setCustomFacultySubject] = useState('');
  const [newCourseInput, setNewCourseInput] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Login states
  const [loginRole, setLoginRole] = useState<'student_bachelors' | 'student_postgrad' | 'doctor' | 'teaching_assistant'>('student_bachelors');
  const [loginIdentifier, setLoginIdentifier] = useState(''); // can be academic ID or national ID
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Password Recovery states
  const [recoveryIdentifier, setRecoveryIdentifier] = useState('');
  const [recoveryQuestion, setRecoveryQuestion] = useState('ما هي مدينتك المفضلة التي تحب زيارتها؟');
  const [recoveryAnswer, setRecoveryAnswer] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newPasswordConfirm, setNewPasswordConfirm] = useState('');

  // Shared UI states
  const [errorCode, setErrorCode] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Auto cascade selection effects
  useEffect(() => {
    const list = EGYPTIAN_INSTITUTIONS.filter(inst => inst.category === instCategory);
    if (list.length > 0) {
      const exists = list.some(u => u.name === selectedUniv);
      if (!exists) {
        setSelectedUniv(list[0].name);
      }
    }
  }, [instCategory]);

  useEffect(() => {
    const inst = EGYPTIAN_INSTITUTIONS.find(i => i.name === selectedUniv);
    if (inst && inst.colleges.length > 0) {
      const exists = inst.colleges.includes(selectedCollegeName);
      if (!exists) {
        setSelectedCollegeName(inst.colleges[0]);
      }
    } else {
      setSelectedCollegeName('');
    }
  }, [selectedUniv]);

  useEffect(() => {
    if (selectedCollegeName) {
      const depts = getDepartmentsForCollege(selectedCollegeName);
      if (depts.length > 0) {
        setDepartment(depts[0]);
      } else {
        setDepartment('عام');
      }

      // Automatically set default faculty subject according to the chosen college
      const courses = getCoursesForCollege(selectedCollegeName);
      if (courses.length > 0) {
        setSelectedFacultySubject(courses[0]);
      } else {
        setSelectedFacultySubject('custom');
      }
    }
  }, [selectedCollegeName]);

  useEffect(() => {
    setCollege(`${selectedCollegeName} - ${selectedUniv}`);
  }, [selectedUniv, selectedCollegeName]);

  const collegesList = [
    'كلية الحاسبات والمعلومات - جامعة المنوفية',
    'كلية الهندسة - جامعة القاهرة',
    'كلية الحاسبات والمعلومات - جامعة عين شمس',
    'كلية التجارة - جامعة الإسكندرية',
    'كلية العلوم - جامعة المنصورة',
    'كلية الطب البشري - جامعة القاهرة',
    'كلية الحقوق - جامعة حلوان',
    'كلية الآداب - جامعة كفر الشيخ',
  ];

  const levelsListAr = [
    'السنة الأولى (الفرقة الأولى)',
    'السنة الثانية (الفرقة الثانية)',
    'السنة الثالثة (الفرقة الثالثة)',
    'السنة الرابعة (الفرقة الرابعة)',
    'السنة الخامسة (بكالوريوس الطب/الهندسة)',
  ];
  const levelsListEn = [
    'First Year (1st Year)',
    'Second Year (2nd Year)',
    'Third Year (3rd Year)',
    'Fourth Year (4th Year)',
    'Fifth Year (MBBCh/Engineering)',
  ];
  const levelsList = lang === 'ar' ? levelsListAr : levelsListEn;

  const postgradLevelsListAr = [
    'تمهيدي ماجستير (أكاديمي)',
    'مرحلة كتابة رسالة الماجستير',
    'مرحلة تمهيدي دكتوراه (PhD)',
    'مرحلة إعداد الأطروحة وبحث الدكتوراه',
    'دبلوم عالي / تخصصي معتمد'
  ];
  const postgradLevelsListEn = [
    'Master Prep (Academic)',
    'Master Thesis Writing Stage',
    'PhD Prep Stage',
    'PhD Dissertation & Research',
    'Specialist High Diploma'
  ];
  const postgradLevelsList = lang === 'ar' ? postgradLevelsListAr : postgradLevelsListEn;

  const doctorTitlesListAr = [
    'أستاذ مساعد (Associate Professor)',
    'أستاذ دكتور (Professor Senior)',
    'مدرس المادة / دكتور أكاديمي'
  ];
  const doctorTitlesListEn = [
    'Associate Professor',
    'Senior Professor',
    'Lecturer / Academic Doctor'
  ];
  const doctorTitlesList = lang === 'ar' ? doctorTitlesListAr : doctorTitlesListEn;

  const taTitlesListAr = [
    'معيد المادة (Teaching Assistant)',
    'مدرس مساعد (Assistant Lecturer)'
  ];
  const taTitlesListEn = [
    'Teaching Assistant',
    'Assistant Lecturer'
  ];
  const taTitlesList = lang === 'ar' ? taTitlesListAr : taTitlesListEn;

  const securityQuestionsListAr = [
    'ما هي مدينتك المفضلة التي تحب زيارتها؟',
    'ما هو اسم أول مدرسة التحقت بها في صغرك؟',
    'ما هو اسم تخصصك المفضل بالثانوية العامة؟',
    'ما هو اسم كتابك أو روايتك المفضلة؟'
  ];
  const securityQuestionsListEn = [
    'What is your favorite city to visit?',
    'What is the name of your first elementary school?',
    'What was your favorite specialty in High School?',
    'What is your favorite book or novel?'
  ];
  const securityQuestionsList = lang === 'ar' ? securityQuestionsListAr : securityQuestionsListEn;

  // Initialize Local Storage Users if empty or outdated and sync with Server central database
  useEffect(() => {
    const syncUsers = async () => {
      try {
        const response = await fetch('/api/get-users');
        if (response.ok) {
          const serverUsers: SavedUser[] = await response.json();
          const localData = localStorage.getItem('EDUMIND_USERS');
          let localUsers: SavedUser[] = [];
          if (localData) {
            try {
              localUsers = JSON.parse(localData);
            } catch {
              localUsers = [];
            }
          }

          // Merge server users with local ones, prioritizing whoever exists
          const userMap = new Map<string, SavedUser>();
          
          // Seed map with server-side users first
          serverUsers.forEach(u => {
            const key = u.academicId || u.nationalId;
            if (key) userMap.set(key, u);
          });

          // Add / overwrite with local storage users
          localUsers.forEach(u => {
            const key = u.academicId || u.nationalId;
            if (key) userMap.set(key, u);
          });

          const mergedUsers = Array.from(userMap.values());
          localStorage.setItem('EDUMIND_USERS', JSON.stringify(mergedUsers));
          
          // If there are any unique local users that don't exist on server yet, upload/register them
          localUsers.forEach(async (u) => {
            const alreadyOnServer = serverUsers.some(su => 
              (su.academicId && su.academicId === u.academicId) || 
              (su.nationalId && su.nationalId === u.nationalId)
            );
            if (!alreadyOnServer && u.academicId !== '123456') {
              try {
                await fetch('/api/register', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(u)
                });
              } catch (err) {
                console.warn('Failed to auto-register local user to server:', err);
              }
            }
          });
        }
      } catch (err) {
        console.warn('Could not sync users with centralized server database:', err);
      }
    };

    const existingUsers = localStorage.getItem('EDUMIND_USERS');
    if (!existingUsers || existingUsers.includes('سحر') || !existingUsers.includes('جامعة المنوفية')) {
      const defaultUsers: SavedUser[] = [
        {
          name: 'فتحي الكيلاني',
          academicId: '123456',
          nationalId: '29904250109876',
          college: 'كلية الحاسبات والمعلومات - جامعة المنوفية',
          department: 'نظم المعلومات',
          academyLevel: 'السنة الثالثة',
          password: '123456',
          securityQuestion: 'ما هي مدينتك المفضلة التي تحب زيارتها؟',
          securityAnswer: 'المنوفية'
        }
      ];
      localStorage.setItem('EDUMIND_USERS', JSON.stringify(defaultUsers));
    }

    syncUsers();
  }, []);

  // Auto-login trigger if saved credentials exist inside localStorage
  useEffect(() => {
    const autoLoginAttempt = async () => {
      try {
        const savedLogin = localStorage.getItem('EDUMIND_REMEMBERED_LOGIN');
        if (savedLogin) {
          const { academicId, password } = JSON.parse(savedLogin);
          if (academicId && password) {
            setLoading(true);
            const users = getSavedUsers();
            const matchedUser = users.find(u => u.academicId === academicId);
            if (matchedUser && matchedUser.password === password) {
              const response = await fetch('/api/verify-login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  name: matchedUser.name,
                  academicId: matchedUser.academicId,
                  nationalId: matchedUser.nationalId,
                  college: matchedUser.college,
                  department: matchedUser.department,
                  academyLevel: matchedUser.academyLevel,
                }),
              });
              const result = await response.json();
              if (response.ok && result.status === 'success') {
                const studentInfo: Student = {
                  name: result.data.studentName || matchedUser.name,
                  academicId: result.data.studentId || matchedUser.academicId,
                  nationalId: result.data.nationalId || matchedUser.nationalId,
                  college: result.data.college || matchedUser.college,
                  department: matchedUser.department || 'عام',
                  academyLevel: matchedUser.academyLevel,
                  role: matchedUser.role || 'student_bachelors',
                  courses: matchedUser.courses || []
                };
                onLoginSuccess(studentInfo, result.data);
              }
            }
          }
        }
      } catch (err) {
        console.warn('Auto login flow bypassed:', err);
      } finally {
        setLoading(false);
      }
    };
    autoLoginAttempt();
  }, []);

  const getSavedUsers = (): SavedUser[] => {
    try {
      const data = localStorage.getItem('EDUMIND_USERS');
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  };

  const saveUserList = (users: SavedUser[]) => {
    localStorage.setItem('EDUMIND_USERS', JSON.stringify(users));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorCode('');
    setSuccessMsg('');

    if (!loginIdentifier.trim()) {
      setErrorCode('الرجاء إدخال الرقم الأكاديمي أو الرقم القومي للمتابعة');
      return;
    }
    if (!loginPassword.trim()) {
      setErrorCode('الرجاء إدخال كلمة المرور');
      return;
    }

    setLoading(true);

    try {
      let users = getSavedUsers();
      let matchedUser = users.find(u => 
        u.academicId === loginIdentifier.trim() || 
        u.nationalId === loginIdentifier.trim()
      );

      // If not stored in local storage, perform a live central server lookup
      if (!matchedUser) {
        try {
          const syncRes = await fetch('/api/get-users');
          if (syncRes.ok) {
            const serverUsers: SavedUser[] = await syncRes.json();
            const userMap = new Map<string, SavedUser>();
            
            serverUsers.forEach(u => {
              const key = u.academicId || u.nationalId;
              if (key) userMap.set(key, u);
            });
            
            users.forEach(u => {
              const key = u.academicId || u.nationalId;
              if (key) userMap.set(key, u);
            });
            
            const mergedList = Array.from(userMap.values());
            saveUserList(mergedList);
            
            // Re-find user
            matchedUser = mergedList.find(u => 
              u.academicId === loginIdentifier.trim() || 
              u.nationalId === loginIdentifier.trim()
            );
          }
        } catch (syncErr) {
          console.warn('Live server lookup failed during login:', syncErr);
        }
      }

      if (!matchedUser) {
        setErrorCode('لم يتم العثور على هذا الحساب في قاعدة البيانات الأكاديمية. يرجى الضغط على "تسجيل حساب جديد" أولاً.');
        setLoading(false);
        return;
      }

      if (matchedUser.password !== loginPassword) {
        setErrorCode('كلمة المرور غير صحيحة! يرجى التحقق مسبقاً أو الضغظ على "نسيت كلمة المرور" لاستعادتها.');
        setLoading(false);
        return;
      }

      // Query Exam committee from server database so they match live layouts
      const response = await fetch('/api/verify-login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: matchedUser.name,
          academicId: matchedUser.academicId,
          nationalId: matchedUser.nationalId,
          college: matchedUser.college,
          department: matchedUser.department,
          academyLevel: matchedUser.academyLevel,
        }),
      });

      const result = await response.json();
      if (response.ok && result.status === 'success') {
        const studentInfo: Student = {
          name: result.data.studentName || matchedUser.name,
          academicId: result.data.studentId || matchedUser.academicId,
          nationalId: result.data.nationalId || matchedUser.nationalId,
          college: result.data.college || matchedUser.college,
          department: matchedUser.department || 'عام',
          academyLevel: matchedUser.academyLevel,
          role: matchedUser.role || 'student_bachelors',
          courses: matchedUser.courses || []
        };
        
        // Persist session if rememberMe is enabled
        if (rememberMe) {
          localStorage.setItem('EDUMIND_REMEMBERED_LOGIN', JSON.stringify({
            academicId: studentInfo.academicId,
            password: matchedUser.password
          }));
        } else {
          localStorage.removeItem('EDUMIND_REMEMBERED_LOGIN');
        }

        onLoginSuccess(studentInfo, result.data);
      } else {
        setErrorCode(result.error || 'حدث خطأ غير متوقع أثناء الدخول.');
      }
    } catch (err) {
      setErrorCode('فشل الاتصال بالخادم. يرجى التحقق من اتصالك بالشبكة.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorCode('');
    setSuccessMsg('');

    const cleanName = name.trim();
    if (!cleanName) {
      setErrorCode(lang === 'ar' ? 'الرجاء إدخال اسمك الكامل رباعياً.' : 'Please enter your full name.');
      return;
    }

    if (lang === 'ar') {
      // Validate strictly Arabic script + spaces
      const isArabic = /^[\u0600-\u06FF\s]+$/.test(cleanName);
      if (!isArabic) {
        setErrorCode('⚠️ كعضو مسجل في منصة اللغة العربية، يجب أن تبدأ وتسجل بيانات اسمك بالكامل بالحروف والكلمات العربية رباعياً.');
        return;
      }
    } else {
      // Validate strictly English script + spaces
      const isEnglish = /^[A-Za-z\s]+$/.test(cleanName);
      if (!isEnglish) {
        setErrorCode('⚠️ As an English registered user, you must fill out your full name quadruple using English letters only.');
        return;
      }
    }

    const isAcademic = role === 'doctor' || role === 'teaching_assistant';
    if (!isAcademic) {
      if (!academicId.trim() && !nationalId.trim()) {
        setErrorCode(lang === 'ar' ? 'يجب إدخال الرقم الأكاديمي أو الرقم القومي للتسجيل التلقائي' : 'Academic ID or National ID is required for automatic registration.');
        return;
      }
      if (!nationalId.trim()) {
        setErrorCode(lang === 'ar' ? 'الرقم القومي للطالب مطلوب ومستوجب للتسجيل الفعلي' : 'The Student National ID is required.');
        return;
      }
      if (nationalId.trim().length !== 14 || isNaN(Number(nationalId))) {
        setErrorCode(lang === 'ar' ? 'الرقم القومي للطالب يجب أن يتكون من 14 رقماً بالكامل دون أي حروف' : 'The National ID must be exactly 14 numeric digits with no letters.');
        return;
      }
    } else {
      if (!nationalId.trim()) {
        setErrorCode(lang === 'ar' ? 'يجب إدخال الرقم القومي أو الكود المالي لأعضاء هيئة التدريس' : 'Employment National ID or Code is required for the faculty.');
        return;
      }
      // For faculty and TAs: can be either 14-digit national ID or general employment code (minimum 4 characters)
      if (nationalId.trim() && nationalId.trim().length !== 14 && nationalId.trim().length < 4) {
        setErrorCode(lang === 'ar' ? 'كود أو الرقم القومي للتوظيف المالي يجب أن يتكون من 14 رقماً أو كود من 4 رموز على الأقل' : 'Your Professional ID or Code must be 14 digits or at least 4 characters long.');
        return;
      }
    }
    if (!password || password.length < 5) {
      setErrorCode(lang === 'ar' ? 'يجب ألا تقل كلمة المرور عن 5 أحرف أو أرقام لتكون آمنة' : 'Password must be at least 5 characters/digits long.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorCode(lang === 'ar' ? 'كلمتا المرور غير متطابقتين، يرجى إعادة تدوينهما بالدقة المطلوبة' : 'Passwords do not match. Please re-type carefully.');
      return;
    }
    if (!securityAnswer.trim()) {
      setErrorCode(lang === 'ar' ? 'يرجى كتابة إجابة سؤال الأمان لاستعادة حسابك في حال فقدانه مسبقاً' : 'Please provide safety question answer to retrieve your account.');
      return;
    }

    const finalCourse = selectedFacultySubject === 'custom' 
      ? customFacultySubject.trim() 
      : selectedFacultySubject;

    if (isAcademic && !finalCourse) {
      setErrorCode(lang === 'ar' ? 'الرجاء كتابة اسم المادة الدراسية المخصصة التي تقوم بتدريسها' : 'Please specify the subject/course you teach.');
      return;
    }

    setLoading(true);

    const users = getSavedUsers();
    // Check duplication locally
    const duplicate = users.find(u => 
      (academicId && u.academicId === academicId.trim()) || 
      (nationalId && u.nationalId === nationalId.trim())
    );

    if (duplicate) {
      setErrorCode(lang === 'ar' ? 'هذا الحساب مسجّل بالفعل مسبقاً! الرجاء تسجيل الدخول مباشرة.' : 'This account is already registered! Please secure login.');
      setLoading(false);
      return;
    }

    const newUser: SavedUser = {
      name: name.trim(),
      academicId: isAcademic ? (nationalId.trim() || `ID-${Math.floor(100000 + Math.random() * 900000)}`) : (academicId.trim() || `ID-${Math.floor(100000 + Math.random() * 900000)}`),
      nationalId: nationalId.trim() || `NID-${Math.floor(100000 + Math.random() * 900000)}`,
      college,
      department: isAcademic ? 'عام' : `${department.trim() || 'عام'} (${specTrack})`,
      academyLevel,
      password,
      securityQuestion,
      securityAnswer: securityAnswer.trim(),
      role: role,
      courses: isAcademic ? [finalCourse] : []
    };

    try {
      // Sync newly registered user with central backup on the server FIRST and check for duplication
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newUser),
      });

      const resData = await response.json();
      if (!response.ok) {
        throw new Error(resData.error || 'عذراً، حدث خطأ أثناء التسجيل في الخادم المركزي.');
      }

      // If server accepted, save locally
      users.push(newUser);
      saveUserList(users);

      setSuccessMsg('تم إنشاء الحساب الأكاديمي بنجاح وبشكل آمن تماماً! تفضل بتسجيل الدخول الآن.');
      
      // Switch back to login page
      setName('');
      setAcademicId('');
      setNationalId('');
      setPassword('');
      setConfirmPassword('');
      setSecurityAnswer('');
      // Prefill login identifier
      setLoginIdentifier(newUser.academicId || newUser.nationalId);
      setFormMode('login');
    } catch (err: any) {
      setErrorCode(err.message || 'فشل رصد وتخزين الحساب المركزي بالخادم. يرجى التحقق من المدخلات.');
    } finally {
      setLoading(false);
    }
  };

  const handleRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorCode('');
    setSuccessMsg('');

    if (!recoveryIdentifier.trim()) {
      setErrorCode('الرجاء كتابة الرقم الأكاديمي أو الرقم القومي للمطابقة');
      return;
    }
    if (!recoveryAnswer.trim()) {
      setErrorCode('الرجاء إدخال إجابة سؤال الأمان الخاص بك للتأكد من ملكية الحساب');
      return;
    }
    if (!newPassword || newPassword.length < 5) {
      setErrorCode('كلمة المرور الجديدة يجب ألا تقل عن 5 رموز');
      return;
    }
    if (newPassword !== newPasswordConfirm) {
      setErrorCode('لا تتطابق كلمات المرور الجديدة المدونة');
      return;
    }

    setLoading(true);

    const users = getSavedUsers();
    const userIndex = users.findIndex(u => 
      u.academicId === recoveryIdentifier.trim() || 
      u.nationalId === recoveryIdentifier.trim()
    );

    if (userIndex === -1) {
      setErrorCode('لم نتمكن من العثور على أي طالب مسجل بهذه الرموز.');
      setLoading(false);
      return;
    }

    const user = users[userIndex];
    if (user.securityQuestion !== recoveryQuestion || user.securityAnswer?.toLowerCase() !== recoveryAnswer.trim().toLowerCase()) {
      setErrorCode('إجابة سؤال الأمان غير مطابقة! يرجى تذكر الإجابة التي أدخلتها عند التسجيل.');
      setLoading(false);
      return;
    }

    // Reset password
    user.password = newPassword;
    users[userIndex] = user;
    saveUserList(users);

    setSuccessMsg('تمت استعادة حسابك وإعادة تعيين كلمة المرور بنجاح! يرجى الدخول بكلمة المرور الجديدة.');
    setLoading(false);
    setLoginIdentifier(user.academicId);
    setFormMode('login');
  };

  const handlePreFill = (studentType: 'ahmed') => {
    setLoginIdentifier('123456');
    setLoginPassword('123456');
  };

  const isAcademic = role === 'doctor' || role === 'teaching_assistant';

  const currentThemeRole = formMode === 'login' ? loginRole : role;

  // Slideshow automatic rotation effect
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    setCurrentSlideIndex(0); // Reset index on layout role update
  }, [currentThemeRole]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

   const getThemeClasses = (roleType: string) => {
    const isAr = lang === 'ar';
    switch (roleType) {
      case 'student_bachelors':
        return {
          primaryBg: 'bg-blue-600',
          hoverBg: 'hover:bg-blue-500',
          textAccent: 'text-blue-400',
          borderAccent: 'border-blue-500/20',
          activeTab: 'bg-blue-600 text-white shadow-sm',
          glowShadow: 'shadow-[0_0_20px_rgba(37,99,235,0.25)]',
          welcomeGradient: 'from-blue-400 to-indigo-300',
          iconColor: 'text-blue-500',
          bannerHeader: isAr 
            ? 'بوابتك الذكية للتميز الأكاديمي الشامل | منصة FWK UniHub مدعومة بأحدث تقنيات الذكاء الاصطناعي' 
            : 'Your Intelligent Gateway to Comprehensive Academic Excellence | FWK UniHub Powered by AI',
          bannerDesc: isAr 
            ? 'استمتع بالوصول الذكي والآمن لمنظومة التعليم العالي. منصة متكاملة تخدم طلاب الجامعات الحكومية، الخاصة، والمعاهد العليا في مصر؛ لتلخيص المحاضرات، إدارة الجداول، وحماية بياناتك الأكاديمية بدقة متناهية تحت إشراف وتطوير المهندس فتحي الكيلاني.' 
            : 'Enjoy smart, secure access to the higher education ecosystem. An integrated platform serving Egyptian public, private, and high institutes to summarize lectures, schedule timetables, and safeguard academic records under the engineering and supervision of Eng. Fathy Al-Keilani.',
          slides: [
            bachelorsImg,
            'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800',
            'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800'
          ]
        };
      case 'student_postgrad':
        return {
          primaryBg: 'bg-indigo-600',
          hoverBg: 'hover:bg-indigo-500',
          textAccent: 'text-indigo-400',
          borderAccent: 'border-indigo-500/20',
          activeTab: 'bg-indigo-600 text-white shadow-sm',
          glowShadow: 'shadow-[0_0_20px_rgba(99,102,241,0.25)]',
          welcomeGradient: 'from-indigo-400 to-emerald-350',
          iconColor: 'text-indigo-500',
          bannerHeader: isAr 
            ? 'منصة لطلبة الدراسات العليا والبحث العلمي في FWK UniHub' 
            : 'FWK UniHub Graduate & Postgrad Research Platform',
          bannerDesc: isAr 
            ? 'أدوات بحثية تفاعلية تلبي احتياجات الماجستير والدكتوراه، وتسهل الوصول للمراجع وتوليد الأسئلة للامتحانات التمهيدية والأطروحات، مع حماية أمنية وتشفير كامل بإدارة م. فتحي الكيلاني.' 
            : 'Interactive research utilities catering to Master & PhD scholars, streamlining reference mapping and AI-driven question bank synthesis under the supervision of Eng. Fathy Al-Keilani.',
          slides: [
            postgradImg,
            'https://images.unsplash.com/photo-1448932223576-0b0b98e73de5?q=80&w=800',
            'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=800'
          ]
        };
      case 'doctor':
        return {
          primaryBg: 'bg-violet-600',
          hoverBg: 'hover:bg-violet-500',
          textAccent: 'text-violet-400',
          borderAccent: 'border-violet-500/20',
          activeTab: 'bg-violet-600 text-white shadow-sm',
          glowShadow: 'shadow-[0_0_20px_rgba(139,92,246,0.25)]',
          welcomeGradient: 'from-violet-400 to-fuchsia-300',
          iconColor: 'text-violet-500',
          bannerHeader: isAr 
            ? 'بوابة الأستاذ وعضو هيئة التدريس بـ FWK UniHub' 
            : 'FWK Professor & Faculty System',
          bannerDesc: isAr 
            ? 'لوحة تحكم ذكية وصارمة لإدارة الكلاسات والسكاشن وتوليد الملخصات الذكية للطلاب مع نظام متطور لرصد الغياب والتحكم الإحصائي بإشراف المهندس فتحي الكيلاني.' 
            : 'A smart administration workspace for lecture uploads, custom classes, smart curriculum generation, and secure attendance tracking optimized by Eng. Fathy Al-Keilani.',
          slides: [
            doctorImg,
            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800',
            'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800'
          ]
        };
      case 'teaching_assistant':
        return {
          primaryBg: 'bg-amber-600',
          hoverBg: 'hover:bg-amber-500',
          textAccent: 'text-amber-400',
          borderAccent: 'border-amber-500/20',
          activeTab: 'bg-amber-600 text-white shadow-sm',
          glowShadow: 'shadow-[0_0_20px_rgba(245,158,11,0.25)]',
          welcomeGradient: 'from-amber-400 to-orange-300',
          iconColor: 'text-amber-500',
          bannerHeader: isAr 
            ? 'لوحة المعيدين والهيئة المعاونة بـ FWK UniHub' 
            : 'FWK UniHub Assistant Professor & TA Desk',
          bannerDesc: isAr 
            ? 'تيسير رصد الغياب والحضور للسكاشن ومتابعة تسليمات التكليفات للطلاب والربط والتحكم الذكي تحت منظومة تعليمية رقمية متكاملة بإشراف م. فتحي الكيلاني.' 
            : 'Enables quick lab attendance logs, student workspace trackers, and section-wide course management under the supervision of Eng. Fathy Al-Keilani.',
          slides: [
            taImg,
            'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800',
            'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800'
          ]
        };
      default:
        return {
          primaryBg: 'bg-blue-600',
          hoverBg: 'hover:bg-blue-500',
          textAccent: 'text-blue-400',
          borderAccent: 'border-blue-500/20',
          activeTab: 'bg-blue-600 text-white shadow-sm',
          glowShadow: 'shadow-[0_0_20px_rgba(37,99,235,0.25)]',
          welcomeGradient: 'from-blue-400 to-indigo-300',
          iconColor: 'text-blue-500',
          bannerHeader: isAr 
            ? 'بوابتك الذكية للتميز الأكاديمي الشامل | منصة FWK UniHub مدعومة بأحدث تقنيات الذكاء الاصطناعي' 
            : 'Your Intelligent Gateway to Comprehensive Academic Excellence | FWK UniHub Powered by AI',
          bannerDesc: isAr 
            ? 'استمتع بالوصول الذكي والآمن لمنظومة التعليم العالي. منصة متكاملة تخدم طلاب الجامعات الحكومية، الخاصة، والمعاهد العليا في مصر؛ لتلخيص المحاضرات، إدارة الجداول، وحماية بياناتك الأكاديمية بدقة متناهية تحت إشراف وتطوير المهندس فتحي الكيلاني.' 
            : 'An integrated system designed to empower students and professors across universities and institutes, certified and architected under the supervision of Eng. Fathy Al-Keilani.',
          slides: [
            bachelorsImg,
            'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800',
            'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800'
          ]
        };
    }
  };

  const theme = getThemeClasses(currentThemeRole);

  return (
    <div id="login_portal_wrapper" className="min-h-screen grid lg:grid-cols-12 bg-[#0A0A0B] text-slate-200 font-sans transition-all duration-300">
      
      {/* Visual Welcome Board */}
      <div id="login_welcome_col" className={`hidden lg:flex lg:col-span-5 bg-[#0D0D10] p-12 flex-col justify-between border-r border-slate-850 ${(formMode === 'register' && !isRoleChosen) ? 'lg:hidden' : ''}`}>
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 ${theme.primaryBg} rounded-lg flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all`}>
            <Sparkles className="h-5 w-5 text-white animate-pulse" />
          </div>
          <span className="font-bold tracking-tight text-lg text-white font-mono">FWK <span className={`${theme.textAccent} italic uppercase text-xs tracking-widest ml-1 transition-all`}>UniHub</span></span>
        </div>

        <div className="my-auto space-y-6">
          <h1 className={`text-2xl lg:text-3xl font-extrabold tracking-tight leading-snug text-white ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
            {theme.bannerHeader}
          </h1>
          <p className={`text-slate-400 leading-relaxed text-sm leading-loose ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
            {theme.bannerDesc}
          </p>

          {/* Animated Thematic Slide Container */}
          {theme.slides && theme.slides.length > 0 && (
            <div className={`relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-slate-800 bg-[#0D0D10]/85 group shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-slate-700/80`}>
              {/* Top-left Floating Badge */}
              <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 text-[9px] font-mono tracking-widest text-blue-400 uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
                <span>{lang === 'ar' ? 'نموذج سيادي ذكي' : 'Sovereign AI Unit'}</span>
              </div>

              {/* Slide image with smooth transitions */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlideIndex}
                  src={theme.slides[currentSlideIndex]}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  alt={`Slide ${currentSlideIndex + 1}`}
                />
              </AnimatePresence>

              {/* Ambient Bottom overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

              {/* Human-centric informative labels overlay inside slide container */}
              <div className={`absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`text-xxs font-mono text-slate-400 max-w-[70%] drop-shadow-md ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                  {currentSlideIndex === 0 && (lang === 'ar' ? 'التوجيه والنمذجة الرسومية التوليدية للمنصة' : 'Generative platform interactive render')}
                  {currentSlideIndex === 1 && (lang === 'ar' ? 'المقررات وتنمية المهارات الأكاديمية والعملية' : 'Curricula & academic core enhancement')}
                  {currentSlideIndex === 2 && (lang === 'ar' ? 'أدوات التشفير والتحقق من الهوية الوطنية الموحدة' : 'Unified security & digital shielding tools')}
                </div>
                
                {/* Dots Indicators */}
                <div className="flex items-center gap-1.5 min-w-[40px] justify-center">
                  {theme.slides.map((_, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setCurrentSlideIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === currentSlideIndex 
                          ? `w-5 ${theme.primaryBg}` 
                          : 'w-1.5 bg-slate-600 hover:bg-slate-400'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="space-y-4 pt-4">
            <div className={`flex items-start gap-3.5 bg-[#14141A] p-4 rounded-xl border border-slate-800 ${lang === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
              <ShieldCheck className="h-5 w-5 text-emerald-400 mt-0.5 shrink-0" />
              <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
                <h4 className="text-sm font-semibold text-white">
                  {lang === 'ar' ? 'بيئة تشفير ورقابة ذكية 🔒' : 'Smart Encryption & Security 🔒'}
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {lang === 'ar' 
                    ? 'تخضع هويتك وكلمة مرورك لنظام حماية وبصمة رقمية مع تفعيل الحصانة الأكاديمية ضد محاولات الغش أثناء الامتحانات.' 
                    : 'Your student identity is secured using digital signatures with strong anti-cheat academic guidelines.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className={`text-xs text-slate-500 font-mono ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
          {lang === 'ar'
            ? 'بروتوكول تسجيل FWK UniHub الموحد لجميع الكليات والجامعات © 2026'
            : 'FWK UniHub Unified Registration Protocol for Higher Education © 2026'
          }
        </div>
      </div>

      {/* Forms Handler Column */}
      <div id="login_form_col" className={`${(formMode === 'register' && !isRoleChosen) ? 'lg:col-span-12 w-full py-16 px-4 md:px-16' : 'lg:col-span-7'} flex items-center justify-center p-6 md:p-12`}>
        <div className={`w-full transition-all duration-350 ${(formMode === 'register' && !isRoleChosen) ? 'max-w-4xl bg-transparent border-transparent shadow-none p-0 border-0' : 'max-w-lg bg-[#14141A] p-8 rounded-3xl border border-slate-800 shadow-xl ' + theme.glowShadow}`}>
          
          {/* Top Panel Global Language Switch */}
          {!(formMode === 'register' && !isRoleChosen) && (
            <div className="flex items-center justify-between border-b border-slate-850 pb-3" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <div className="flex items-center gap-1.5 flex-row">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">PORTAL STATUS: SECURED</span>
              </div>
              {toggleLang && (
                <button
                  type="button"
                  onClick={toggleLang}
                  className="flex items-center gap-1.5 py-1 px-3 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/20 rounded-lg text-[10px] font-extrabold transition cursor-pointer"
                >
                  <Globe className="h-3.5 w-3.5 animate-spin-slow" />
                  <span>{lang === 'ar' ? 'Switch to English (EN)' : 'التحويل للغة العربية (AR)'}</span>
                </button>
              )}
            </div>
          )}

          {/* Messages Alerts */}
          {errorCode && (
            <div className="text-red-400 font-semibold text-xs bg-red-950/40 p-4 rounded-xl border border-red-500/20 text-center leading-relaxed">
              {errorCode}
            </div>
          )}

          {successMsg && (
            <div className="text-emerald-400 font-semibold text-xs bg-emerald-950/40 p-4 rounded-xl border border-emerald-500/20 text-center leading-relaxed">
              {successMsg}
            </div>
          )}

          {/* 1. LOGIN INTERFACE */}
          {formMode === 'login' && (
            <div className="space-y-6">
              <div className={`space-y-2 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                <h2 className={`text-2xl font-bold tracking-tight text-white flex items-center gap-2 ${lang === 'ar' ? 'justify-end' : 'justify-start'}`}>
                  {lang === 'ar' ? (
                    <>
                      <span>تسجيل الدخول الآمن</span>
                      <ShieldCheck className={`h-6 w-6 ${theme.textAccent}`} />
                    </>
                  ) : (
                    <>
                      <ShieldCheck className={`h-6 w-6 ${theme.textAccent}`} />
                      <span>{portalTranslations.en.loginTitle}</span>
                    </>
                  )}
                </h2>
                <p className="text-slate-400 text-xs">
                  {lang === 'ar' 
                    ? 'أدخل الكود الأكاديمي أو الرقم القومي مع كلمة المرور لفتح غرف البوابة' 
                    : portalTranslations.en.loginSubtitle}
                </p>
              </div>

              {/* Dynamic Role Type Selector Tab Bar for Login Page Themes */}
              <div className={`space-y-1.5 bg-[#0D0D10] p-1.5 rounded-2xl border border-slate-850/60 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                <label className="block text-[10px] font-bold text-slate-400 mb-1 px-1">
                  {lang === 'ar' ? 'اختر نوع هويتك لتغيير الثيم الأكاديمي ولون الواجهة:' : 'Select your identity to switch the academic theme:'}
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5 p-0.5" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                  <button
                    type="button"
                    onClick={() => setLoginRole('student_bachelors')}
                    className={`py-2 px-1 text-[10px] font-bold rounded-lg transition cursor-pointer text-center ${
                      loginRole === 'student_bachelors'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {lang === 'ar' ? 'طالب بكالوريوس' : 'Bachelor Level'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginRole('student_postgrad')}
                    className={`py-2 px-1 text-[10px] font-bold rounded-lg transition cursor-pointer text-center ${
                      loginRole === 'student_postgrad'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {lang === 'ar' ? 'دراسات عليا' : 'Postgraduate'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginRole('doctor')}
                    className={`py-2 px-1 text-[10px] font-bold rounded-lg transition cursor-pointer text-center ${
                      loginRole === 'doctor'
                        ? 'bg-violet-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {lang === 'ar' ? 'عضو هيئة تدريس' : 'Faculty Member'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginRole('teaching_assistant')}
                    className={`py-2 px-1 text-[10px] font-bold rounded-lg transition cursor-pointer text-center ${
                      loginRole === 'teaching_assistant'
                        ? 'bg-amber-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {lang === 'ar' ? 'معيد بمقرر' : 'Teaching Asst.'}
                  </button>
                </div>
              </div>
              <form onSubmit={handleLogin} className={`space-y-4 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-300">
                    {lang === 'ar' ? portalTranslations.ar.academicLabel : portalTranslations.en.academicLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder={lang === 'ar' ? portalTranslations.ar.academicPlaceholder : portalTranslations.en.academicPlaceholder}
                    className="w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 font-mono text-right"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className={`flex items-center justify-between ${lang === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
                    <button
                      type="button"
                      onClick={() => {
                        setErrorCode('');
                        setFormMode('recover');
                      }}
                      className="text-xxs font-semibold text-blue-400 hover:text-blue-300 transition cursor-pointer"
                    >
                      {lang === 'ar' ? portalTranslations.ar.forgotPassword : portalTranslations.en.forgotPassword}
                    </button>
                    <label className="block text-xs font-semibold text-slate-300">
                      {lang === 'ar' ? portalTranslations.ar.passwordLabel : portalTranslations.en.passwordLabel}
                    </label>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder={lang === 'ar' ? portalTranslations.ar.passwordPlaceholder : portalTranslations.en.passwordPlaceholder}
                      className="w-full bg-[#0D0D10] border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-white placeholder-slate-650 focus:outline-none focus:border-blue-500 font-sans text-right"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className={`flex items-center justify-between pt-1 ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="remember_me_checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded bg-[#0D0D10] border-slate-800 text-blue-500 focus:ring-0 cursor-pointer"
                    />
                    <label htmlFor="remember_me_checkbox" className="text-xxs text-slate-400 select-none cursor-pointer">
                      {lang === 'ar' ? portalTranslations.ar.rememberMe : portalTranslations.en.rememberMe}
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full cursor-pointer bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-5 rounded-xl transition text-xs shadow-md shadow-blue-950/20 text-center flex items-center justify-center gap-2`}
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <span>{lang === 'ar' ? portalTranslations.ar.loginBtn : portalTranslations.en.loginBtn}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 transition" />
                    </>
                  )}
                </button>

                <div className="pt-4 text-center border-t border-slate-900">
                  <button
                    type="button"
                    onClick={() => {
                      setErrorCode('');
                      setFormMode('register');
                    }}
                    className="text-xxs font-extrabold text-indigo-400 hover:text-indigo-300 transition cursor-pointer"
                  >
                    {lang === 'ar' ? portalTranslations.ar.noAccount : portalTranslations.en.noAccount}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 2. REGISTRATION INTERFACE */}
          {formMode === 'register' && (
            <div className="space-y-6">
              {isRoleChosen && (
                <div className={`space-y-1 ${lang === 'ar' ? 'text-right' : 'text-left'} animate-fade-in`}>
                  <h2 className={`text-xl font-bold text-white flex items-center gap-2 ${lang === 'ar' ? 'justify-end' : 'justify-start'}`}>
                    {lang === 'ar' ? (
                      <>
                        <span>إنشاء حساب أكاديمي جديد</span>
                        <UserCheck className="h-5 w-5 text-emerald-400" />
                      </>
                    ) : (
                      <>
                        <UserCheck className="h-5 w-5 text-emerald-400" />
                        <span>Create New Academic Account</span>
                      </>
                    )}
                  </h2>
                  <p className="text-slate-400 text-xxs">
                    {lang === 'ar' 
                      ? 'يتوافق هذا التسجيل مع لوائح وزارة التعليم العالي المصرية والمجلس الأعلى للجامعات' 
                      : 'This registration strictly complies with the Egyptian Ministry of Higher Education regulatory frameworks.'}
                  </p>
                </div>
              )}

              {!isRoleChosen ? (
                /* PRISTINE ROLE CHOICE CARDS VIEW */
                <div className="space-y-8 text-center animate-fade-in py-6">
                  <div className="space-y-3">
                    <h1 className="text-3xl font-black text-white tracking-tight flex items-center justify-center gap-2.5">
                      <span>{lang === 'ar' ? 'بوابة تأسيس الحسابات الأكاديمية الموحدة' : portalTranslations.en.registerMainTitle}</span>
                      <UserCheck className="h-7 w-7 text-blue-400 animate-pulse" />
                    </h1>
                    <p className="text-slate-400 text-xs max-w-xl mx-auto leading-relaxed">
                      {lang === 'ar' 
                        ? 'الرجاء مراجعة الهويات الأكاديمية المتاحة واختيار رتبتك لبدء التسجيل. سيقوم النظام بتأمين لجانك وحصانتك العلمية تلقائياً.' 
                        : portalTranslations.en.registerSubtitle}
                    </p>
                  </div>

                  <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl text-center text-xs font-bold font-sans">
                    {lang === 'ar' 
                      ? 'الرجاء تحديد نوع الحساب الأكاديمي أولاً من الخيارات الاسترشادية التالية لبدء التسجيل:' 
                      : 'Please select your certified academic account role from the option cards below to load your form fields:'}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {/* OPTION 1: student_bachelors */}
                    <button
                      type="button"
                      onClick={() => {
                        setRole('student_bachelors');
                        setAcademyLevel(lang === 'ar' ? 'السنة الثالثة (الفرقة الثالثة)' : 'Third Year (3rd Year)');
                        setIsRoleChosen(true);
                      }}
                      className={`p-5 bg-[#0D0D10] hover:bg-blue-950/10 border border-slate-800 hover:border-blue-500/40 rounded-2xl transition-all cursor-pointer space-y-2 group flex flex-col justify-between h-40 ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                    >
                      <div className={`flex items-center justify-between w-full ${lang === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
                        <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition">
                          <UserCheck className="h-4 w-4" />
                        </div>
                        <span className="text-[10px] uppercase font-bold text-blue-500">{lang === 'ar' ? 'طالب بكالوريوس' : 'Bachelor'}</span>
                      </div>
                      <div>
                        <h3 className="text-sm font-extrabold text-white">{lang === 'ar' ? 'طالب بكالوريوس / ليسانس' : 'Bachelor / Undergraduate Student'}</h3>
                        <p className="text-[10px] text-slate-400 leading-normal mt-1">
                          {lang === 'ar' 
                            ? 'تحميل وتلخيص المحاضرات، بنوك الأسئلة، تتبع غرف وخرائط اللجان الأكاديمية بنقرة واحدة.' 
                            : 'Upload/summarize lectures, study question sheets, and discover committee desks easily.'}
                        </p>
                      </div>
                    </button>

                    {/* OPTION 2: student_postgrad */}
                    <button
                      type="button"
                      onClick={() => {
                        setRole('student_postgrad');
                        setAcademyLevel(lang === 'ar' ? 'مرحلة كتابة رسالة الماجستير' : 'Master Thesis Writing Stage');
                        setIsRoleChosen(true);
                      }}
                      className={`p-5 bg-[#0D0D10] hover:bg-indigo-950/10 border border-slate-800 hover:border-indigo-500/40 rounded-2xl transition-all cursor-pointer space-y-2 group flex flex-col justify-between h-40 ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                    >
                      <div className={`flex items-center justify-between w-full ${lang === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
                        <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition">
                          <UserCheck className="h-4 w-4" />
                        </div>
                        <span className="text-[10px] uppercase font-bold text-indigo-500">{lang === 'ar' ? 'دراسات عليا' : 'Postgraduate'}</span>
                      </div>
                      <div>
                        <h3 className="text-sm font-extrabold text-white">{lang === 'ar' ? 'طالب دراسات عليا والبحث العلمي' : 'Graduate & Research Scholar'}</h3>
                        <p className="text-[10px] text-slate-400 leading-normal mt-1">
                          {lang === 'ar' 
                            ? 'أدوات الذكاء الاصطناعي للأبحاث التفاعلية والأطروحات العلمية مع مراجعة المخرجات الأكاديمية.' 
                            : 'AI research models, citation mapping, custom thesis tools, and academic summaries.'}
                        </p>
                      </div>
                    </button>

                    {/* OPTION 3: doctor */}
                    <button
                      type="button"
                      onClick={() => {
                        setRole('doctor');
                        setAcademyLevel(lang === 'ar' ? 'مدرس المادة / دكتور أكاديمي' : 'Lecturer / Academic Doctor');
                        setSecurityAnswer('أكاديمي');
                        setSecurityQuestion('تخصصك العام');
                        setDepartment('عام');
                        setCollege('كلية الحاسبات والمعلومات - جامعة المنوفية');
                        setIsRoleChosen(true);
                      }}
                      className={`p-5 bg-[#0D0D10] hover:bg-emerald-950/10 border border-slate-800 hover:border-emerald-500/40 rounded-2xl transition-all cursor-pointer space-y-2 group flex flex-col justify-between h-40 ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                    >
                      <div className={`flex items-center justify-between w-full ${lang === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
                        <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition">
                          <UserCheck className="h-4 w-4" />
                        </div>
                        <span className="text-[10px] uppercase font-bold text-emerald-500 font-sans">{lang === 'ar' ? 'عضو تدريس' : 'Professor'}</span>
                      </div>
                      <div>
                        <h3 className="text-sm font-extrabold text-white">{lang === 'ar' ? 'الأستاذ الدكتور (هيئة التدريس)' : 'Professor Doctor (Faculty)'}</h3>
                        <p className="text-[10px] text-slate-400 leading-normal mt-1">
                          {lang === 'ar' 
                            ? 'إعداد وتعميم امتحانات المواد، تلخيص المقررات، رصد لوحات الحضور والغياب وتحليل الدرجات تلقائياً.' 
                            : 'Formulate syllabus, publish exams, register attendance sheets, and analyze dynamic grades.'}
                        </p>
                      </div>
                    </button>

                    {/* OPTION 4: teaching_assistant */}
                    <button
                      type="button"
                      onClick={() => {
                        setRole('teaching_assistant');
                        setAcademyLevel(lang === 'ar' ? 'معيد المادة (Teaching Assistant)' : 'Teaching Assistant');
                        setSecurityAnswer('أكاديمي');
                        setSecurityQuestion('تخصصك العام');
                        setDepartment('عام');
                        setCollege('كلية الحاسبات والمعلومات - جامعة المنوفية');
                        setIsRoleChosen(true);
                      }}
                      className={`p-5 bg-[#0D0D10] hover:bg-amber-950/10 border border-slate-800 hover:border-amber-500/40 rounded-2xl transition-all cursor-pointer space-y-2 group flex flex-col justify-between h-40 ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                    >
                      <div className={`flex items-center justify-between w-full ${lang === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
                        <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition">
                          <UserCheck className="h-4 w-4" />
                        </div>
                        <span className="text-[10px] uppercase font-bold text-amber-500">{lang === 'ar' ? 'معيد المادة' : 'Assistant / TA'}</span>
                      </div>
                      <div>
                        <h3 className="text-sm font-extrabold text-white">{lang === 'ar' ? 'معيد بقسم الكلية ومعاون التدريس' : 'Teaching Assistant & Associates'}</h3>
                        <p className="text-[10px] text-slate-400 leading-normal mt-1">
                          {lang === 'ar' 
                            ? 'متابعة كشوفات حضور وغياب السكاشن للطلاب، ومشاركة تكليفات وامتحانات مصغرة للمقرر.' 
                            : 'Track student labs checklists, register attendance, and share micro-assignments.'}
                        </p>
                      </div>
                    </button>
                  </div>

                  <div className="pt-4 border-t border-slate-900 flex justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorCode('');
                        setFormMode('login');
                      }}
                      className="bg-[#09090c] hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-white text-xs font-semibold py-2.5 px-6 rounded-xl transition cursor-pointer"
                    >
                      {lang === 'ar' ? 'إلغاء والعودة لتسجيل الدخول' : 'Cancel and return to login'}
                    </button>
                  </div>
                </div>
              ) : (
                /* EXPANDED ROLE DETAIL REGISTRATION VIEW */
                <div className={`space-y-4 ${lang === 'ar' ? 'text-right' : 'text-left'} animate-fade-in`}>
                  
                  {/* Dynamic Heading with reset */}
                  <div className={`flex items-center justify-between bg-slate-900/40 border border-slate-850 p-3 rounded-xl ${lang === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
                    <button
                      type="button"
                      onClick={() => setIsRoleChosen(false)}
                      className="text-xxs font-black text-blue-400 hover:text-blue-300 transition shrink-0 cursor-pointer"
                    >
                      {lang === 'ar' ? '↩️ تغيير نوع الحساب الرئيسي' : '↩️ Click to Change Account Role'}
                    </button>
                    <span className="text-xxs font-extrabold text-slate-300">
                      {lang === 'ar' ? 'نوع الحساب المحدد: ' : 'Selected Account Role: '}&nbsp;
                      <span className="text-emerald-400 underline font-black">
                        {role === 'student_bachelors' && (lang === 'ar' ? 'طالب بكالوريوس' : 'Bachelor level')}
                        {role === 'student_postgrad' && (lang === 'ar' ? 'دراسات عليا' : 'Postgraduate')}
                        {role === 'doctor' && (lang === 'ar' ? 'عضو هيئة تدريس' : 'Faculty Professor')}
                        {role === 'teaching_assistant' && (lang === 'ar' ? 'معيد بمقرر' : 'Teaching Assistant')}
                      </span>
                    </span>
                  </div>

                  {/* Active Selector Bar for Micro adjustments */}
                  <div className="space-y-1.5">
                    <div className="grid grid-cols-4 gap-1 p-1 bg-[#0D0D10] rounded-xl border border-slate-800" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                      <button
                        type="button"
                        onClick={() => {
                          setRole('student_bachelors');
                          setAcademyLevel(lang === 'ar' ? 'السنة الثالثة (الفرقة الثالثة)' : 'Third Year (3rd Year)');
                        }}
                        className={`py-1.5 px-0.5 text-[9px] font-bold rounded-lg transition cursor-pointer text-center ${
                          role === 'student_bachelors'
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {lang === 'ar' ? 'طالب' : 'Student'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setRole('student_postgrad');
                          setAcademyLevel(lang === 'ar' ? 'مرحلة كتابة رسالة الماجستير' : 'Master Thesis Writing Stage');
                        }}
                        className={`py-1.5 px-0.5 text-[9px] font-bold rounded-lg transition cursor-pointer text-center ${
                          role === 'student_postgrad'
                            ? 'bg-indigo-600 text-white shadow-sm'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {lang === 'ar' ? 'بحث علمي' : 'Scholar'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setRole('doctor');
                          setAcademyLevel(lang === 'ar' ? 'مدرس المادة / دكتور أكاديمي' : 'Lecturer / Academic Doctor');
                          setSecurityAnswer('أكاديمي');
                          setSecurityQuestion('تخصصك العام');
                          setDepartment('عام');
                          setCollege('كلية الحاسبات والمعلومات - جامعة المنوفية');
                        }}
                        className={`py-1.5 px-0.5 text-[9px] font-bold rounded-lg transition cursor-pointer text-center ${
                          role === 'doctor'
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {lang === 'ar' ? 'أستاذ' : 'Professor'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setRole('teaching_assistant');
                          setAcademyLevel(lang === 'ar' ? 'معيد المادة (Teaching Assistant)' : 'Teaching Assistant');
                          setSecurityAnswer('أكاديمي');
                          setSecurityQuestion('تخصصك العام');
                          setDepartment('عام');
                          setCollege('كلية الحاسبات والمعلومات - جامعة المنوفية');
                        }}
                        className={`py-1.5 px-0.5 text-[9px] font-bold rounded-lg transition cursor-pointer text-center ${
                          role === 'teaching_assistant'
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {lang === 'ar' ? 'معيد' : 'TA'}
                      </button>
                    </div>
                  </div>

                  <form onSubmit={handleRegister} className={`space-y-6 ${lang === 'ar' ? 'text-right' : 'text-left'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                {!isAcademic ? (
                  <>
                    {/* Student Basic Personal Information Section */}
                    <div className="bg-[#0D0D10] p-4.5 rounded-2xl border border-slate-850 space-y-4">
                      <span className="text-[10px] font-bold text-blue-400 block pb-1 border-b border-slate-900">
                        {lang === 'ar' ? '1. بيانات الهوية الشخصية والاتصال 🧑‍🎓' : '1. Personal Identity & Contact Information 🧑‍🎓'}
                      </span>
                      
                      <div className="space-y-1">
                        <label className="block text-[11px] font-semibold text-slate-300">
                          {lang === 'ar' ? portalTranslations.ar.fullNameLabel : portalTranslations.en.fullNameLabelEn}
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={lang === 'ar' ? 'مثال : فتحى وحيد فتحى كيلاني' : 'e.g. Fathy Waheed Fathy Keilani'}
                          className={`w-full bg-[#14141A] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="block text-[11px] font-semibold text-slate-300">
                            {lang === 'ar' ? portalTranslations.ar.academicIdLabel : portalTranslations.en.academicIdLabelEn}
                          </label>
                          <input
                            type="text"
                            required
                            value={academicId}
                            onChange={(e) => setAcademicId(e.target.value)}
                            placeholder={lang === 'ar' ? 'مثل: 123456' : 'e.g. 123456'}
                            className={`w-full bg-[#14141A] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 font-mono ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[11px] font-semibold text-slate-300">
                            {lang === 'ar' ? portalTranslations.ar.nationalIdLabel : portalTranslations.en.nationalIdLabelEn}
                          </label>
                          <input
                            type="text"
                            required
                            value={nationalId}
                            onChange={(e) => setNationalId(e.target.value)}
                            placeholder={lang === 'ar' ? 'الرقم القومي الخاص بك من البطاقة' : 'Your 14-digit National ID'}
                            className={`w-full bg-[#14141A] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 font-mono ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#0D0D10] p-4.5 rounded-2xl border border-slate-850 space-y-4">
                      <span className="text-[10px] font-bold text-blue-400 block pb-1 border-b border-slate-900">
                        {lang === 'ar' ? '2. الكلية والتخصص والتسجيل الجامعي 🏛️' : '2. College, Track & Academic Registration 🏛️'}
                      </span>

                    {/* 1. SECTION: Category of Institution and University selector */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative">
                      
                      {/* Category of Institution Selection */}
                      <div className="space-y-1">
                        <label className="block text-xxs font-semibold text-slate-300 font-sans">
                          {lang === 'ar' ? 'تصنيف المؤسسة التعليمية' : 'Institution Classification'}
                        </label>
                        <select
                          value={instCategory}
                          onChange={(e) => setInstCategory(e.target.value as any)}
                          className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                        >
                          {INSTITUTION_CATEGORIES.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {getCategoryLabel ? getCategoryLabel(cat.id, cat.label) : cat.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* University Selection (Filtered automatically by Selected Category) */}
                      <div className="space-y-1 relative">
                        <label className="block text-xxs font-semibold text-slate-300 font-sans font-bold">
                          {lang === 'ar' ? 'الجامعة أو المعهد الأكاديمي' : 'Certified University or Institute'}
                        </label>
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => {
                              setShowUnivMenu(!showUnivMenu);
                              setShowCollegeMenu(false);
                            }}
                            className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white flex items-center justify-between cursor-pointer ${lang === 'ar' ? 'text-right flex-row' : 'text-left flex-row-reverse'}`}
                          >
                            <span className="text-slate-500 text-[9px]">▼</span>
                            <span className="font-bold text-blue-400 font-sans">
                              {selectedUniv || (lang === 'ar' ? "اختر الجامعة" : "Select University")}
                            </span>
                          </button>
                          
                          {showUnivMenu && (
                            <div className="absolute top-11 right-0 left-0 bg-[#111114] border border-slate-800 rounded-xl p-3 z-50 shadow-2xl space-y-2 max-h-[290px] overflow-y-auto">
                              <input
                                type="text"
                                placeholder={lang === 'ar' ? "ابحث عن الجامعة بداخل هذه القائمة..." : "Search inside this list..."}
                                value={univSearch}
                                onChange={(e) => setUnivSearch(e.target.value)}
                                className={`w-full bg-[#070709] border border-slate-800 rounded-lg px-3 py-1.5 text-xxs text-white focus:outline-none focus:border-blue-500 font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                              />
                              
                              <div className="space-y-0.5 pt-1">
                                {EGYPTIAN_INSTITUTIONS.filter((inst) => {
                                  const matchesTab = inst.category === instCategory;
                                  const matchesSearch = inst.name.includes(univSearch.trim()) || univSearch.trim() === '';
                                  return matchesTab && matchesSearch;
                                }).map((inst, i) => (
                                  <button
                                    key={i}
                                    type="button"
                                    onClick={() => {
                                      setSelectedUniv(inst.name);
                                      setShowUnivMenu(false);
                                      setUnivSearch('');
                                    }}
                                    className={`w-full hover:bg-slate-800/60 p-2 text-xxs rounded transition flex items-center justify-between text-slate-300 hover:text-white font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                                  >
                                    <span>{inst.name}</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                    </div>

                    {/* 2. SECTION: College Selector and Year/Academy Level */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative">
                      
                      {/* College search / selection (Filtered automatically by Selected University) */}
                      <div className="space-y-1 relative">
                        <label className="block text-xxs font-semibold text-slate-300 font-sans font-bold">
                          {lang === 'ar' ? 'الكلية والقطاع العلمي المتاح' : 'Faculty / Science Branch'}
                        </label>
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => {
                              setShowCollegeMenu(!showCollegeMenu);
                              setShowUnivMenu(false);
                            }}
                            className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white flex items-center justify-between cursor-pointer ${lang === 'ar' ? 'text-right flex-row' : 'text-left flex-row-reverse'}`}
                          >
                            <span className="text-slate-500 text-[9px]">▼</span>
                            <span className="font-bold text-blue-400 font-sans">
                              {selectedCollegeName || (lang === 'ar' ? "اختر الكلية" : "Select Faculty")}
                            </span>
                          </button>

                          {showCollegeMenu && (
                            <div className="absolute top-11 right-0 left-0 bg-[#111114] border border-slate-800 rounded-xl p-3 z-50 shadow-2xl space-y-2 max-h-[290px] overflow-y-auto font-sans">
                              <input
                                type="text"
                                placeholder={lang === 'ar' ? "ابحث بداخل كليات الجامعة المحددة..." : "Search inside selection colleges list..."}
                                value={collegeSearch}
                                onChange={(e) => setCollegeSearch(e.target.value)}
                                className={`w-full bg-[#070709] border border-slate-800 rounded-lg px-3 py-1.5 text-xxs text-white focus:outline-none focus:border-blue-500 ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                              />
                              <div className="space-y-0.5">
                                {(EGYPTIAN_INSTITUTIONS.find(i => i.name === selectedUniv)?.colleges || []).filter((cl) => {
                                  return cl.includes(collegeSearch.trim()) || collegeSearch.trim() === '';
                                }).map((cl, i) => (
                                  <button
                                    key={i}
                                    type="button"
                                    onClick={() => {
                                      setSelectedCollegeName(cl);
                                      setShowCollegeMenu(false);
                                      setCollegeSearch('');
                                    }}
                                    className={`w-full hover:bg-slate-800/60 p-2 text-xxs rounded transition text-slate-300 hover:text-white ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                                  >
                                    {cl}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Level / Academic title selection */}
                      <div className="space-y-1">
                        <label className="block text-xxs font-semibold text-slate-300 font-sans">
                          {lang === 'ar' ? 'الفرقة أو السنة الدراسية' : 'Year / Academic Grade'}
                        </label>
                        <select
                          value={academyLevel}
                          onChange={(e) => setAcademyLevel(e.target.value)}
                          className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                        >
                          {(role === 'student_postgrad' ? postgradLevelsList : levelsList).map((lvl, idx) => (
                            <option key={idx} value={lvl}>{lvl}</option>
                          ))}
                        </select>
                      </div>

                    </div>

                    {/* 3. SECTION: Specific Department and Specialization Track (General / Credit) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Department Select (Filtered automatically by College Name) */}
                      <div className="space-y-1">
                        <label className="block text-xxs font-semibold text-slate-300 font-sans font-bold">
                          {lang === 'ar' ? 'القسم الأكاديمي الفعلي للكلية' : 'Effective College Department'}
                        </label>
                        <select
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
                          className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                        >
                          {getDepartmentsForCollege(selectedCollegeName).length > 0 ? (
                            getDepartmentsForCollege(selectedCollegeName).map((dept, i) => (
                              <option key={i} value={dept}>{dept}</option>
                            ))
                          ) : (
                            <option value="عام">
                              {lang === 'ar' ? 'عام / لا يوجد أقسام مخصصة' : 'General / No specific division'}
                            </option>
                          )}
                        </select>
                      </div>

                      {/* Specialization Track Selector Option block: "جينيرال" or "كريديت" */}
                      <div className="space-y-1">
                        <label className="block text-xxs font-semibold text-slate-300 font-sans font-bold">
                          {lang === 'ar' ? 'مسار التخصص العلمي' : 'Scientific Specialization Track'}
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          {(['جينيرال', 'كريديت'] as const).map((trackOpt) => (
                            <button
                              key={trackOpt}
                              type="button"
                              onClick={() => setSpecTrack(trackOpt)}
                              className={`py-2 px-4 rounded-xl border text-xs font-bold transition-all text-center cursor-pointer flex items-center justify-center gap-1.5 ${
                                specTrack === trackOpt
                                  ? 'border-blue-500 bg-blue-500/10 text-white shadow-lg shadow-blue-500/5'
                                  : 'border-slate-800 bg-[#0D0D10] text-slate-400 hover:text-slate-300 hover:border-slate-700'
                              }`}
                            >
                              <div className={`w-3 h-3 rounded-full flex items-center justify-center border ${
                                specTrack === trackOpt ? 'border-blue-500' : 'border-slate-600'
                              }`}>
                                {specTrack === trackOpt && (
                                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                                )}
                              </div>
                              <span>
                                {trackOpt === 'جينيرال' 
                                  ? (lang === 'ar' ? 'جينيرال' : 'General') 
                                  : (lang === 'ar' ? 'ساعات معتمدة / كريديت' : 'Credit Hours')}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                    </div>

                    </div>

                    <div className="grid grid-cols-2 gap-4" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                      <div className="space-y-1">
                        <label className="block text-xxs font-semibold text-slate-300">
                          {lang === 'ar' ? 'كلمة المرور (أكثر من 5 حروف)' : 'Password (5+ characters)'}
                        </label>
                        <input
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder={lang === 'ar' ? 'تشفير كلمة مرور جديدة' : 'Type new password'}
                          className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white/90 placeholder-slate-600 focus:outline-none focus:border-blue-500 ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-xxs font-semibold text-slate-300">
                          {lang === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                        </label>
                        <input
                          type="password"
                          required
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder={lang === 'ar' ? 'تأكيد الباسورد ثانية' : 'Confirm password again'}
                          className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white/90 placeholder-slate-600 focus:outline-none focus:border-blue-500 ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans">
                      <div className="space-y-1">
                        <label className="block text-xxs font-semibold text-slate-300 font-sans">
                          {lang === 'ar' ? 'سؤال الأمان (لاستعادة الحساب)' : 'Security Question (for recovery)'}
                        </label>
                        <select
                          value={securityQuestion}
                          onChange={(e) => setSecurityQuestion(e.target.value)}
                          className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-3 py-2.5 text-xxs text-white focus:outline-none focus:border-blue-500 cursor-pointer ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                        >
                          {securityQuestionsList.map((q, idx) => (
                            <option key={idx} value={q}>{q}</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="block text-xxs font-semibold text-slate-300 font-sans font-bold">
                          {lang === 'ar' ? 'إجابة السؤال الأمنية السرية' : 'Secret Security Answer'}
                        </label>
                        <input
                          type="text"
                          required
                          value={securityAnswer}
                          onChange={(e) => setSecurityAnswer(e.target.value)}
                          placeholder={lang === 'ar' ? 'للاستعادة في حال نسيان الباسورد' : 'Used for password recovery'}
                          className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Simplified Form fields for doctor & teaching_assistant */}
                    <div className="space-y-1 font-sans">
                      <label className="block text-xxs font-semibold text-slate-300">
                        {lang === 'ar' ? 'الاسم الأكاديمي بالكامل' : 'Full Academic Name'}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={lang === 'ar' ? 'مثال : فتحى وحيد فتحى كيلاني' : 'e.g. Fathy Waheed Fathy Keilani'}
                        className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                      />
                    </div>

                    <div className="space-y-1 font-sans">
                      <label className="block text-xxs font-semibold text-slate-300">
                        {lang === 'ar' ? 'الرقم القومي (14 رقماً) أو كود التعيين المالي' : 'National ID (14 digits) or Employment Code'}
                      </label>
                      <input
                        type="text"
                        required
                        value={nationalId}
                        onChange={(e) => setNationalId(e.target.value)}
                        placeholder={lang === 'ar' ? 'أدخل الرقم القومي أو الرقم الوظيفي التعريفي' : 'Enter 14-digit National ID or Employment Code'}
                        className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 font-mono ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                      />
                    </div>

                    <div className="bg-[#0D0D10] p-4 rounded-2xl border border-slate-850 space-y-4">
                      <span className="text-[10px] font-bold text-emerald-400 block pb-1 border-b border-slate-900">
                        {lang === 'ar' ? 'مقر الجوده والاعتماد الأكاديمي للجامعة التابع لها 🏛️' : 'Quality Assurance & Academic Accreditation Affiliation 🏛️'}
                      </span>

                      {/* 1. Category and University Selector for Faculty */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative">
                        {/* Category of Institution Selection */}
                        <div className="space-y-1">
                          <label className="block text-xxs font-semibold text-slate-300 font-sans">
                            {lang === 'ar' ? 'تصنيف المؤسسة التعليمية' : 'Institution Classification'}
                          </label>
                          <select
                            value={instCategory}
                            onChange={(e) => setInstCategory(e.target.value as any)}
                            className={`w-full bg-[#111114] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 cursor-pointer font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                          >
                            {INSTITUTION_CATEGORIES.map((cat) => (
                              <option key={cat.id} value={cat.id}>
                                {getCategoryLabel ? getCategoryLabel(cat.id, cat.label) : cat.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* University Selection */}
                        <div className="space-y-1 relative">
                          <label className="block text-xxs font-semibold text-slate-300 font-sans font-bold">
                            {lang === 'ar' ? 'الجامعة أو المعهد الأكاديمي المعتمد' : 'Certified University or Institute'}
                          </label>
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() => {
                                setShowUnivMenu(!showUnivMenu);
                                setShowCollegeMenu(false);
                              }}
                              className={`w-full bg-[#111114] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white flex items-center justify-between cursor-pointer ${lang === 'ar' ? 'text-right flex-row' : 'text-left flex-row-reverse'}`}
                            >
                              <span className="text-slate-500 text-[9px]">▼</span>
                              <span className="font-bold text-emerald-400 font-sans">
                                {selectedUniv || (lang === 'ar' ? "اختر الجامعة" : "Select University")}
                              </span>
                            </button>
                            
                            {showUnivMenu && (
                              <div className="absolute top-11 right-0 left-0 bg-[#0D0D10] border border-slate-800 rounded-xl p-3 z-50 shadow-2xl space-y-2 max-h-[220px] overflow-y-auto">
                                <input
                                  type="text"
                                  placeholder={lang === 'ar' ? "ابحث عن الجامعة بداخل هذه القائمة..." : "Search inside list..."}
                                  value={univSearch}
                                  onChange={(e) => setUnivSearch(e.target.value)}
                                  className={`w-full bg-[#070709] border border-slate-800 rounded-lg px-3 py-1.5 text-xxs text-white focus:outline-none focus:border-emerald-500 font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                                />
                                
                                <div className="space-y-0.5 pt-1">
                                  {EGYPTIAN_INSTITUTIONS.filter((inst) => {
                                    const matchesTab = inst.category === instCategory;
                                    const matchesSearch = inst.name.includes(univSearch.trim()) || univSearch.trim() === '';
                                    return matchesTab && matchesSearch;
                                  }).map((inst, i) => (
                                    <button
                                      key={i}
                                      type="button"
                                      onClick={() => {
                                        setSelectedUniv(inst.name);
                                        setShowUnivMenu(false);
                                        setUnivSearch('');
                                      }}
                                      className="w-full hover:bg-slate-800/60 p-2 text-right text-xxs rounded transition flex items-center justify-between text-slate-300 hover:text-white font-sans"
                                    >
                                      <span>{inst.name}</span>
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* 2. College Selector for Faculty */}
                      <div className="space-y-1 relative" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                        <label className="block text-xxs font-semibold text-slate-300 font-sans font-bold">
                          {lang === 'ar' ? 'الكلية والقطاع العلمي المتخصص به' : 'Faculty / Science Branch Specialization'}
                        </label>
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => {
                              setShowCollegeMenu(!showCollegeMenu);
                              setShowUnivMenu(false);
                            }}
                            className={`w-full bg-[#111114] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white flex items-center justify-between cursor-pointer font-sans ${lang === 'ar' ? 'text-right flex-row' : 'text-left flex-row-reverse'}`}
                          >
                            <span className="text-slate-500 text-[9px]">▼</span>
                            <span className="font-bold text-emerald-400 font-sans">
                              {selectedCollegeName || (lang === 'ar' ? "اختر الكلية" : "Select Faculty")}
                            </span>
                          </button>

                          {showCollegeMenu && (
                            <div className="absolute top-11 right-0 left-0 bg-[#0D0D10] border border-slate-800 rounded-xl p-3 z-50 shadow-2xl space-y-2 max-h-[220px] overflow-y-auto font-sans">
                              <input
                                  type="text"
                                  placeholder={lang === 'ar' ? "ابحث بداخل كليات الجامعة المحددة..." : "Search inside selection colleges..."}
                                  value={collegeSearch}
                                  onChange={(e) => setCollegeSearch(e.target.value)}
                                  className={`w-full bg-[#070709] border border-slate-800 rounded-lg px-3 py-1.5 text-xxs text-white focus:outline-none focus:border-emerald-500 ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                              />
                              <div className="space-y-0.5">
                                {(EGYPTIAN_INSTITUTIONS.find(i => i.name === selectedUniv)?.colleges || []).filter((cl) => {
                                  return cl.includes(collegeSearch.trim()) || collegeSearch.trim() === '';
                                }).map((cl, i) => (
                                  <button
                                    key={i}
                                    type="button"
                                    onClick={() => {
                                      setSelectedCollegeName(cl);
                                      setShowCollegeMenu(false);
                                      setCollegeSearch('');
                                    }}
                                    className={`w-full hover:bg-slate-800/60 p-2 text-xxs rounded transition text-slate-300 hover:text-white font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                                  >
                                    {cl}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className={`block text-xxs font-semibold text-slate-300 flex items-center gap-1 ${lang === 'ar' ? 'justify-end' : 'justify-start'}`}>
                          <span>{lang === 'ar' ? 'المقرر الدراسي المتخصص فيه (مادة التخصص) 🎓' : 'Specialization Subject / Course 🎓'}</span>
                        </label>
                        <div className="relative font-sans">
                          <select
                            value={selectedFacultySubject}
                            onChange={(e) => setSelectedFacultySubject(e.target.value)}
                            className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                          >
                            {getCoursesForCollege(selectedCollegeName).map((courseName, idx) => (
                              <option key={idx} value={courseName}>{courseName}</option>
                            ))}
                            <option value="custom">
                              {lang === 'ar' ? 'أخرى (مقرر جامعي مخصص) ✒️' : 'Other (Custom Course) ✒️'}
                            </option>
                          </select>
                        </div>

                        {selectedFacultySubject === 'custom' && (
                          <div className={`space-y-1 mt-2.5 animate-fade-in ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                            <label className="block text-[10px] font-semibold text-slate-400">
                              {lang === 'ar' ? 'أدخل اسم المقرر الجامعي بدقة:' : 'Enter custom course name precisely:'}
                            </label>
                            <input
                              type="text"
                              value={customFacultySubject}
                              onChange={(e) => setCustomFacultySubject(e.target.value)}
                              placeholder={lang === 'ar' ? 'مثال: هندسة القوى والتوزيع الكهربي' : 'e.g., Computer Network Security'}
                              className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-650 focus:outline-none focus:border-blue-500 font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                            />
                          </div>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xxs font-semibold text-slate-300">
                          {lang === 'ar' ? (role === 'doctor' ? 'الدرجة واللقب العلمي' : 'المسمى الوظيفي المعتمد') : (role === 'doctor' ? 'Lecturer Title & Grade' : 'Certified TA Job Title')}
                        </label>
                        <select
                          value={academyLevel}
                          onChange={(e) => setAcademyLevel(e.target.value)}
                          className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                        >
                          {role === 'doctor' && doctorTitlesList.map((lvl, idx) => (
                            <option key={idx} value={lvl}>{lvl}</option>
                          ))}
                          {role === 'teaching_assistant' && taTitlesList.map((lvl, idx) => (
                            <option key={idx} value={lvl}>{lvl}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                      <div className="space-y-1">
                        <label className="block text-xxs font-semibold text-slate-300">
                          {lang === 'ar' ? 'كلمة المرور' : 'Password'}
                        </label>
                        <input
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder={lang === 'ar' ? 'تشفير كلمة مرور جديدة' : 'Type password'}
                          className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white/95 placeholder-slate-600 focus:outline-none focus:border-blue-500 font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-xxs font-semibold text-slate-300">
                          {lang === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                        </label>
                        <input
                          type="password"
                          required
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder={lang === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm password'}
                          className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white/95 placeholder-slate-600 focus:outline-none focus:border-blue-500 font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className={`flex items-center gap-3 pt-2 ${lang === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
                  <button
                    type="button"
                    onClick={() => {
                      setErrorCode('');
                      setFormMode('login');
                    }}
                    className="w-1/3 bg-[#0D0D10] hover:bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold py-3 px-4 rounded-xl transition cursor-pointer text-center"
                  >
                    {lang === 'ar' ? 'إلغاء والعودة' : 'Cancel & Return'}
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-2/3 cursor-pointer bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-5 rounded-xl transition text-xs shadow-md shadow-emerald-950/20 text-center flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                    ) : (
                      <span>{lang === 'ar' ? 'تأكيد وإنشاء الحساب' : 'Confirm & Create Account'}</span>
                    )}
                  </button>
                </div>

              </form>
            </div>
          )}
          </div>
          )}

          {/* 3. PASSWORD RECOVERY INTERFACE */}
          {formMode === 'recover' && (
            <div className={`space-y-6 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
              <div className="space-y-1">
                <h2 className={`text-xl font-bold text-white flex items-center gap-2 ${lang === 'ar' ? 'justify-end' : 'justify-start'}`}>
                  {lang === 'ar' ? (
                    <>
                      <span>استعادة الحساب وإعادة تعيين الباسورد</span>
                      <HelpCircle className="h-5 w-5 text-amber-500" />
                    </>
                  ) : (
                    <>
                      <HelpCircle className="h-5 w-5 text-amber-500" />
                      <span>Account Recovery & Password Reset</span>
                    </>
                  )}
                </h2>
                <p className="text-slate-400 text-xxs">
                  {lang === 'ar' ? 'يرجى مطابقة معرف الطالب الخاص بك مع إجابة سؤال الأمان لإفراز وتغيير كلمة السر فوراً' : 'Verify your academic identifier and secret security answer to reset your password immediately.'}
                </p>
              </div>

              <form onSubmit={handleRecovery} className="space-y-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-300">
                    {lang === 'ar' ? 'الرقم الأكاديمي أو الرقم القومي للطالب' : 'Academic ID or Student National ID'}
                  </label>
                  <input
                    type="text"
                    required
                    value={recoveryIdentifier}
                    onChange={(e) => setRecoveryIdentifier(e.target.value)}
                    placeholder={lang === 'ar' ? 'أدخل الـ ID أو بطاقة الـ 14 رقماً' : 'Enter ID or 14-digit National ID card'}
                    className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 font-mono ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-300">
                    {lang === 'ar' ? 'سؤال الأمان الذي اخترته عند التسجيل' : 'Your Configured Security Question'}
                  </label>
                  <select
                    value={recoveryQuestion}
                    onChange={(e) => setRecoveryQuestion(e.target.value)}
                    className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                  >
                    {securityQuestionsList.map((q, idx) => (
                      <option key={idx} value={q}>{q}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-300">
                    {lang === 'ar' ? 'إجابة سؤال الأمان المحددة من قبلك' : 'Your Secret Security Answer'}
                  </label>
                  <input
                    type="text"
                    required
                    value={recoveryAnswer}
                    onChange={(e) => setRecoveryAnswer(e.target.value)}
                    placeholder={lang === 'ar' ? 'اكتب الإجابة المفصلة' : 'Type exact answer'}
                    className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                  <div className="space-y-1">
                    <label className="block text-xxs font-semibold text-slate-300">
                      {lang === 'ar' ? 'كلمة المرور الجديدة' : 'New Password'}
                    </label>
                    <input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder={lang === 'ar' ? 'اكتب كلمة مرور جديدة' : 'Type new password'}
                      className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500 ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xxs font-semibold text-slate-300">
                      {lang === 'ar' ? 'تأكيد كلمة المرور الجديدة' : 'Confirm New Password'}
                    </label>
                    <input
                      type="password"
                      required
                      value={newPasswordConfirm}
                      onChange={(e) => setNewPasswordConfirm(e.target.value)}
                      placeholder={lang === 'ar' ? 'تأكيد كلمة المرور الجديدة' : 'Confirm password again'}
                      className={`w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500 ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                    />
                  </div>
                </div>

                <div className={`flex items-center gap-3 pt-2 ${lang === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
                  <button
                    type="button"
                    onClick={() => {
                      setErrorCode('');
                      setFormMode('login');
                    }}
                    className="w-1/3 bg-[#0D0D10] hover:bg-slate-900 border border-slate-800 text-slate-400 text-xs py-3 px-4 rounded-xl transition cursor-pointer text-center"
                  >
                    {lang === 'ar' ? 'إلغاء والعودة' : 'Cancel & Return'}
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-2/3 cursor-pointer bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-5 rounded-xl transition text-xs shadow-md text-center flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                    ) : (
                      <span>{lang === 'ar' ? 'إعادة التعيين والتسجيل مسبقاً' : 'Reset and Complete Sign On'}</span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
