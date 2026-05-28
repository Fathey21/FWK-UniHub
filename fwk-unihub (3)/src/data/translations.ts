/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TranslationDictionary {
  appName: string;
  subtitle: string;
  logout: string;
  academicId: string;
  college: string;
  welcomeDoctor: string;
  welcomeStudent: string;
  
  // Navigation tabs
  dashboard: string;
  summarizer: string;
  solver: string;
  quizzes: string;
  locator: string;
  alerts: string;
  instructions: string;
  about: string;
  help: string;
  todo: string;

  // Login
  academicLogin: string;
  academicLoginDesc: string;
  placeholderId: string;
  placeholderPassword: string;
  rememberMe: string;
  loginBtn: string;
  loginError: string;
  nationalIdLabel: string;
}

export const TRANSLATIONS: Record<'ar' | 'en', TranslationDictionary> = {
  ar: {
    appName: 'FWK UniHub',
    subtitle: 'النظام الذكي المتكامل للتعليم العالي',
    logout: 'تسجيل الخروج',
    academicId: 'الرقم الأكاديمي',
    college: 'الكلية',
    welcomeDoctor: 'مرحباً بك مجدداً، الدكتور:',
    welcomeStudent: 'مرحباً بك مجدداً، الطالب:',
    
    dashboard: 'لوحة الأداء الإحصائي',
    summarizer: 'تلخيص المحاضرات والملخصات',
    solver: 'حل وشرح الامتحانات',
    quizzes: 'الامتحانات الذكية',
    locator: 'خريطة لجان الامتحانات',
    alerts: 'التنبيهات وجدول الامتحانات',
    instructions: 'إرشادات الكليات',
    about: 'عن التطبيق والملكية',
    help: 'المساعدة والملاحظات',
    todo: 'جدولة المهام والتكليفات',

    academicLogin: 'بوابة تسجيل الدخول الأكاديمي الموحد - FWK UniHub',
    academicLoginDesc: 'يرجى إدخال الرقم الأكاديمي والرقم السري الموثقين من شؤون الطلاب للولوج للمنصة',
    placeholderId: 'الرقم الأكاديمي (مثال: 123456)',
    placeholderPassword: 'كلمة المرور الشخصية المتكاملة',
    rememberMe: 'تذكر معلومات الدخول الأكاديمية',
    loginBtn: 'تسجيل الدخول الآمن للمنصة',
    loginError: 'عذراً، الرقم الأكاديمي أو كلمة المرور غير صحيحة. يرجى المحاولة مجدداً.',
    nationalIdLabel: 'الرقم القومي للطالب (14 رقم)',
  },
  en: {
    appName: 'FWK UniHub',
    subtitle: 'The Smart Ecosystem for Higher Education',
    logout: 'Logout',
    academicId: 'Academic ID',
    college: 'College',
    welcomeDoctor: 'Welcome back, Professor:',
    welcomeStudent: 'Welcome back, Student:',
    
    dashboard: 'Performance Dashboard',
    summarizer: 'Lecture Summarizer & Notes',
    solver: 'Exam Solver & Coach',
    quizzes: 'Smart Quizzes',
    locator: 'Exam Room Maps',
    alerts: 'Schedules & Reminders',
    instructions: 'College Guidelines',
    about: 'About & Information',
    help: 'Help & Feedback',
    todo: 'Study Todo Planner',

    academicLogin: 'FWK UniHub - Unified Academic Login',
    academicLoginDesc: 'Enter your Academic ID and authenticated password provided by your College Dean Office',
    placeholderId: 'Academic ID (e.g., 123456)',
    placeholderPassword: 'Your Secure Academic Password',
    rememberMe: 'Remember my credentials on this device',
    loginBtn: 'Secure Login to Platform',
    loginError: 'Invalid Academic ID or secret key. Please try again or contact support.',
    nationalIdLabel: 'National Identity Number (14 digits)',
  }
};
