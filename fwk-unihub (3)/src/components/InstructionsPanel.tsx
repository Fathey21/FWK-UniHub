import React, { useState } from 'react';
import { BookOpen, AlertCircle, Compass, Shield, Users, Clock, Flame } from 'lucide-react';
import { motion } from 'motion/react';

interface CollegeGuide {
  id: string;
  name: string;
  ename: string;
  color: string;
  icon: any;
  generalRules: string[];
  disciplinaryAction: string[];
  essentialTools: string[];
  contactEmail: string;
}

const COLLEGES_DATA: CollegeGuide[] = [
  {
    id: 'engineering',
    name: 'كلية الهندسة',
    ename: 'Faculty of Engineering',
    color: 'from-blue-600 to-cyan-500',
    icon: Compass,
    generalRules: [
      'احرص على التواجد في ورش العمل واللجان قبل موعد الامتحان بـ 30 دقيقة على الأقل لالستفادة من وقت توزيع الكراسات.',
      'يمنع تماماً استخدام أي هاتف ذكي أو ساعة متصلة بالإنترنت داخل اللجان الهندسية.',
      'تجهيز ورقة القوانين والـ Formula Sheets المعتمدة من أستاذ المادة والحرص على عدم الكتابة عليها.',
      'الالتزام بقواعد السلامة المهنية داخل معامل الهندسة الكيميائية والقوى والورش الجامعية.'
    ],
    disciplinaryAction: [
      'فقدان درجات أعمال السنة في حال الغياب غير المبرر عن الورش العملية بنسبة تزيد عن 15%.',
      'الحرمان من تسليم مشروع التخرج في حال ضبط أي محاولة اقتباس أو غش علمي (Plagiarism) دون توثيق واضح.'
    ],
    essentialTools: [
      'آلة حاسبة علمية غير قابلة للبرمجة (مثل Casio fx-991ARX)',
      'أقلام رسم هندسي، فرجار، ومسطرة حرف T بطول مناسب',
      'لوحة بيضاء وبطاقة الهوية الأكاديمية (الكرنيه)'
    ],
    contactEmail: 'engineering.support@univ.edu.eg'
  },
  {
    id: 'computers',
    name: 'كلية الحاسبات والمعلومات',
    ename: 'Faculty of Computers & Information',
    color: 'from-purple-600 to-indigo-500',
    icon: Shield,
    generalRules: [
      'إجراء الفحص التجريبي لنظم التشغيل وبيئة التطوير قبل بدء الاختبار بـ 15 دقيقة والتأكد من استقرار الإنترنت الخاص بالقاعة.',
      'ممنوع مشاركة أي شفرة برمجية (Code snippets) أو استخدام وحدات التخزين الخارجية (USB) داخل المعامل.',
      'الالتزام بالـ Repository والروابط الرسمية المحددة لرفع الكود النهائي.',
      'يمنع تماماً استخدام منصات الذكاء الاصطناعي الخارجية أثناء الامتحانات العملية إلا في حال التصريح بذلك بشكل رسمي.'
    ],
    disciplinaryAction: [
      'يعتبر الكود منسوخاً وتطبق عقوبة الغش على كلا الطرفين في حال تطابق الشفرة البرمجية بنسبة تتجاوز الحدود المسموحة.',
      'الإبعاد المؤقت عن الشبكة الأكاديمية في حال محاولة الوصول المباشر إلى خوادم الكلية دون تصريح مسبق.'
    ],
    essentialTools: [
      'لابتوب في الامتحانات المدعومة بالإحضار الذاتي (BYOD) مع تثبيت البرامج اللازمة المتفقة مع المنهج الدراسي',
      'حساب جيت هاب جامعي فعال ومرتبط بالبريد الإلكتروني للكلية',
      'مفتاح المرور الإلكتروني الثنائي (2FA) المعتمد في البوابة الموحدة'
    ],
    contactEmail: 'fci.tech@univ.edu.eg'
  },
  {
    id: 'medicine',
    name: 'كلية الطب البشري',
    ename: 'Faculty of Medicine',
    color: 'from-rose-600 to-pink-500',
    icon: Users,
    generalRules: [
      'الالتزام بارتداء البالطو الأبيض بالكامل والمظهر المهني اللائق داخل المستشفيات التعليمية والمعامل الميدانية.',
      'ممنوع تصوير المرضى أو نشر أي بيانات متعلقة بالملفات الطبية للحالات السريرية احتراماً لخصوصيتهم المطلقة.',
      'تطهير الأدوات الطبية والشخصية واستخدام الكمامات الطبية طوال التواجد في قاعات الشرح والعمليات.',
      'اتباع توجيهات الأطباء والمشرفين الاستشاريين في اللجان الشفهية (OSCE).'
    ],
    disciplinaryAction: [
      'الحرمان الفوري من دخول امتحانات التقييم السريري في حال المساس بخصوصية المرضى أو إساءة المعاملة الإكلينيكية.',
      'تأجيل الفصل الدراسي وتكرار دورة التدريب كاملة عند الإخلال بقواعد الأمان الحيوي ومراقبة العدوى.'
    ],
    essentialTools: [
      'سماعة طبيب عالية الجودة، ومطرقة الأعصاب، وجهاز قياس تمدد الحدقة الطبي',
      'البطاقة البحثية السريرية المعقمة والبالطو المهني اللائق',
      'كراسة متابعة الحالات (Logbook) الموقعة من رئيس القسم'
    ],
    contactEmail: 'medicine.dean@univ.edu.eg'
  },
  {
    id: 'pharmacy',
    name: 'كلية الصيدلة',
    ename: 'Faculty of Pharmacy',
    color: 'from-emerald-600 to-teal-500',
    icon: Flame,
    generalRules: [
      'الالتزام بقواعد السلامة الكيميائية التامة داخل المعامل وتجنب استنشاق المركبات الطائرة أو ملامستها دون قفازات واقية.',
      'تجنب تناول أي أطعمة أو مشروبات داخل البنية المعملية التابعة للقسم كلياً.',
      'كل تركيب كيميائي أو مستحضر صيدلي يجب تدوينه بدقة مع وجود بطاقة تعريفية واضحة للمكونات.'
    ],
    disciplinaryAction: [
      'فقدان حق استكمال التجربة والحصول على صفر في حال المخالفة الجسيمة لتعليمات وإرشادات السلامة أو التسبب في تلف الأجهزة.',
      'الإحالة للتحقيق الفوري عند ثبوت الحصول على نتائج تجريبية مزيفة أو غش في تقارير المواد الكيميائية.'
    ],
    essentialTools: [
      'البالطو المعملي الأبيض والنظارات الواقية والقفازات الملائمة للتعامل مع الأحماض',
      'دفتر التحضيرات المعملية وبطاقات الترقيم والتصنيف المعتمدة للمركبات',
      'مقياس الحرارة الزجاجي الفوري والمحاقن المعيارية'
    ],
    contactEmail: 'pharmacy.support@univ.edu.eg'
  }
];

const COMPARISON_CATEGORIES = [
  {
    id: 'fees',
    titleAr: '1. المصاريف والرسوم الدراسية 💵',
    titleEn: '1. Tuition & Fees 💵',
    generalAr: 'مدعوم بالكامل من الدولة. يدفع الطالب مصاريف سنوية رمزية جداً (تتراوح بين بضع مئات إلى آلاف قليلة من الجنيهات حسب الكلية).',
    generalEn: 'Fully subsidized by the state. The student pays a very nominal annual fee (ranging from a few hundred to a few thousand EGP depending on the college).',
    creditAr: 'نظام بمصاريف مرتفعة. يتم حساب تكلفة السنة الدراسية بناءً على عدد الساعات التي تسجلها في كل ترم، وتصل الرسوم لعشرات الآلاف سنوياً.',
    creditEn: 'High-fee system. The cost of the academic year is calculated based on the number of hours registered each term, reaching tens of thousands EGP annually.',
    icon: '💸',
  },
  {
    id: 'flexibility',
    titleAr: '2. نظام تسجيل المواد والمرونة 📅',
    titleEn: '2. Course Registration & Flexibility 📅',
    generalAr: 'جدول المواد ثابت وإجباري لكل الدفعة. تنزل لك مواد معينة في كل تيرم، ولا يمكنك اختيار الدكتور أو وقت المحاضرة، وتتحرك خطوة بخطوة مع كامل الدفعة.',
    generalEn: 'Fixed and mandatory schedule for the entire batch. Specific subjects are set each semester; you cannot choose professors or class timings, moving synchronized with your peer group.',
    creditAr: 'مرونة عالية جداً. أنت من يختار جدولك والمواد التي تدرسها في الترم (في حدود شروط معينة)، ويمكنك اختيار أستاذ المادة وتحديد أوقات المحاضرات التي تناسبك.',
    creditEn: 'High flexibility. You choose your schedule and the subjects you study in the term (under pre-requisite rules). You can select your professor and fit lectures into your preferred times.',
    icon: '⚡',
  },
  {
    id: 'failure',
    titleAr: '3. الرسوب والنجاح (شيل المواد) ⚠️',
    titleEn: '3. Failing & Repeating Subjects ⚠️',
    generalAr: 'إذا رسبت في مادة، تؤجلها للعام القادم وتدخل بها "امتحان تخلفات"، وإذا رسبت في عدد كبير من المواد (أكثر من مادتين غالباً) تعيد السنة بالكامل بكل موادها التي نجحت فيها مسبقاً!',
    generalEn: 'If you fail a subject, you forward it to the next year as a "carrying exam". If you fail more than two subjects, you typically repeat the entire academic year with all finished components!',
    creditAr: 'لا يوجد شيء اسمه "إعادة سنة". إذا رسبت في مادة، تعيد دراستها هي فقط في الترم الصيفي (Summer Course) أو في الترم التالي، وتدفع ثمن ساعاتها مجدداً وتستمر في دراستك عادي جداً.',
    creditEn: 'No such thing as "repeating the academic year". If you fail, you retake only that specific course in the Summer semester or next term, pay its hours fee again, and proceed smoothly.',
    icon: '🚀',
  },
  {
    id: 'specialization',
    titleAr: '4. التخصص والأقسام 🎯',
    titleEn: '4. Specialization & Programs 🎯',
    generalAr: 'التخصص يعتمد غالباً على التنسيق الداخلي للكلية والمجموع الذي حققته في السنة الأولى (أو إعدادي في هندسة).',
    generalEn: 'Specialization usually depends on internal college coordination (GPA cut-off) and grades achieved in the first preparatory year.',
    creditAr: 'تتيح تخصصات وبرامج بينية حديثة ومطلوبة بشدة في سوق العمل (مثل الذكاء الاصطناعي، البرمجيات، هندسة الطاقة) قد لا تتوفر بالعام، وتقبل أحياناً بتقديرات أقل لأنها مدفوعة.',
    creditEn: 'Offers modern interdisciplinary programs highly sought after in the market (e.g., AI, Software Eng, Renewable Energy). Often accepts slightly lower entrance ranks due to self-funding.',
    icon: '💡',
  },
  {
    id: 'density',
    titleAr: '5. الكثافة الطلابية والشهادة 🎓',
    titleEn: '5. Student Capacity & Certificates 🎓',
    generalAr: 'أعداد الطلاب في المدرجات تكون ضخمة جداً (تصل للمئات)، والشهادة في النهاية هي الشهادة الحكومية التقليدية.',
    generalEn: 'Student volume in lecture halls is huge (often reaching hundreds). The certificate awarded is the standard traditional national degree.',
    creditAr: 'أعداد الطلاب تكون أقل بكثير في المحاضرات (مما يتيح استيعاباً وتواصلاً أفضل مع الدكاترة)، وتتميز الشهادة بكتابة اسم "البرنامج الخاص" المعتمد، وبعضها يقدم شهادات مشتركة (Dual Degree) مع جهات أجنبية.',
    creditEn: 'Significantly smaller class sizes, allowing better comprehension and direct professor interaction. The degree specifies the specialized program name, with options for Dual Degrees with foreign universities.',
    icon: '🏢',
  }
];

export default function InstructionsPanel() {
  const [selectedCollege, setSelectedCollege] = useState<string>('engineering');
  const [activeSubTab, setActiveSubTab] = useState<'byLaws' | 'systemCompare'>('byLaws');
  const [failedCount, setFailedCount] = useState<number>(0);
  const [hourCost, setHourCost] = useState<number>(650);
  const [simCollege, setSimCollege] = useState<'engineering' | 'computers' | 'commerce'>('engineering');
  const [lang, setLang] = useState<'ar' | 'en'>(() => {
    return (localStorage.getItem('EDUMIND_LANG') === 'en' ? 'en' : 'ar');
  });

  // Sync with language changes manually if needed
  React.useEffect(() => {
    const handleStorage = () => {
      setLang(localStorage.getItem('EDUMIND_LANG') === 'en' ? 'en' : 'ar');
    };
    window.addEventListener('storage', handleStorage);
    // Poll to keep it accurate
    const interval = setInterval(handleStorage, 1000);
    return () => {
      window.removeEventListener('storage', handleStorage);
      clearInterval(interval);
    };
  }, []);

  const activeCollege = COLLEGES_DATA.find(c => c.id === selectedCollege) || COLLEGES_DATA[0];
  const IconComponent = activeCollege.icon;

  // Simulator evaluations
  const getSimulationResult = () => {
    const averageCourseCredits = simCollege === 'engineering' ? 3 : simCollege === 'computers' ? 3 : 2;
    const totalFailedCredits = failedCount * averageCourseCredits;
    const summerCost = totalFailedCredits * hourCost;

    if (failedCount === 0) {
      return {
        generalStatusAr: '✅ حالة ممتازة ومثالية! تنتقل للسنة التالية مباشرة بدون أي مواد محملة وبتقديرك الكامل.',
        generalStatusEn: '✅ Excellent standing! Advance to the next year immediately with full marks.',
        creditStatusAr: '✅ حالة ممتازة! مسار طبيعي بمعدل تراكمي متميز ومجموع ساعات مستمر بثبات.',
        creditStatusEn: '✅ Perfect standing! Normal pathway with continuous GPA and steady hours registration.',
        verdictAr: 'كل النظم رائعة ومستقرة تماماً عندما تكون متفوقاً! 🌟',
        verdictEn: 'Both pathways are exceptionally stable when you excel! 🌟',
        costImpactAr: 'لا تكاليف إضافية في النظامين.',
        costImpactEn: 'No extra fees in both systems.'
      };
    } else if (failedCount <= 2) {
      return {
        generalStatusAr: `⚠️ تنتقل للسنة التالية حاملاً مادتين كـ "مواد تخلفات" تجري اختبارها مع دفع مصاريف إدارية بسيطة جداً.`,
        generalStatusEn: `⚠️ Advance carrying ${failedCount} "backlog" course(s) to clear next year with minimal state admin fees.`,
        creditStatusAr: `🎯 لا رسوب؛ تسجل المادتين بترم صيفي (Summer) أو ترم تالي. الساعات الضائعة هي ${totalFailedCredits} ساعة.`,
        creditStatusEn: `🎯 No failing year; register courses in Summer or next term. Total re-take hours: ${totalFailedCredits} credits.`,
        verdictAr: 'النظام العام يسمح بمرور آمن حتى مادتين، بينما نظام الساعات المعتمدة يوفر فرصة للتحسين السريع بالصيف.',
        verdictEn: 'General system allows safe progression with up to 2 subjects, while Credit Hours offers rapid summer GPA repair.',
        costImpactAr: `الساعات المعتمدة ستكلفك حوالي ${summerCost} جنيه إضافية لإعادة الساعات (${totalFailedCredits} ساعات × ${hourCost} جم). مقابل بضع جنيهات في العام.`,
        costImpactEn: `Credit hours will cost approx. ${summerCost} EGP to retake (${totalFailedCredits} credits × ${hourCost} EGP). Versus practically free in General.`
      };
    } else {
      return {
        generalStatusAr: '❌ رسوب وإعادة السنة بالكامل! ستقوم بإعادة دراسة وتأدية امتحانات كافة المواد التي رسبت فيها، وقد تضطر للانتظار وتجميد القيد.',
        generalStatusEn: '❌ Failed! Repeat the entire year for these subjects. Progression is frozen for the whole traditional year.',
        creditStatusAr: `🎯 لا يوجد رسوب سنة! تتقدم عادي وتدرس مواد المستوى الأعلى، وتعيد فقط هذه المواد بالصيف أو الترمات اللاحقة بمفردها.`,
        creditStatusEn: `🎯 No repeating year! You proceed, register higher level courses, and only retake failed modules in Summer or next terms separately.`,
        verdictAr: 'هنا يبرز تفوق نظام الساعات المعتمدة التام؛ حيث يحميك من خسارة "سنة كاملة من عمرك" في حال تعثرك بأكثر من مادتين!',
        verdictEn: 'This is where Credit Hours reigns supreme: saving you a "whole year of your life" by localizing fails without full fallback.',
        costImpactAr: `الساعات المعتمدة ستكلفك حوالي ${summerCost} جنيه لإعادة الساعات (${totalFailedCredits} ساعات × ${hourCost} جم). لكنك تربح سنة كاملة من عمرك!`,
        costImpactEn: `Credit hours will cost approx. ${summerCost} EGP to retake (${totalFailedCredits} credits × ${hourCost} EGP), but you save an entire calendar year!`
      };
    }
  };

  const simResult = getSimulationResult();

  return (
    <div id="instructions_panel_wrapper" className={`space-y-6 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
      
      {/* Top Main Banner Card */}
      <div className="bg-[#111114] border border-slate-800 rounded-2xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative">
          <div className="text-center md:text-right space-y-2 order-2 md:order-1">
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center justify-center md:justify-end gap-2">
              <span className="text-blue-400 font-mono text-[11px] bg-blue-500/10 px-3 py-0.5 rounded-full border border-blue-500/20">EDUMIND GUIDES</span>
              <span>{lang === 'ar' ? 'مركز التعليمات الأكاديمية والمقارنات العظمى' : 'Academic Instructions & Education Guides'}</span>
            </h2>
            <p className="text-xs text-slate-400 max-w-xl leading-relaxed">
              {lang === 'ar' 
                ? 'استكشف لوائح الكليات، أو قارن بدقة احترافية متناهية بين النظام الحكومي العام (General) ونظام الساعات المعتمدة (Credit) مع محاكاة تأثير النتائج دراسياً ومالياً.'
                : 'Explore specific college laboratory regulations, or closely compare the traditional Government General pathway versus the Credit Hours system with interactive impact calculators.'}
            </p>
          </div>
          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-2xl shrink-0 order-1 md:order-2">
            <BookOpen className="h-8 w-8 text-blue-400 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Primary Sub-Tabs Switcher */}
      <div className="flex bg-[#0D0D10] p-1.5 rounded-xl border border-slate-850 max-w-md mx-auto relative z-10">
        <button
          onClick={() => setActiveSubTab('byLaws')}
          className={`flex-1 py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
            activeSubTab === 'byLaws'
              ? 'bg-blue-600 text-white shadow'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Compass className="h-4 w-4" />
          <span>{lang === 'ar' ? 'إرشادات الكليات واللوائح 🏛️' : 'College Regulations 🏛️'}</span>
        </button>
        <button
          onClick={() => setActiveSubTab('systemCompare')}
          className={`flex-1 py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
            activeSubTab === 'systemCompare'
              ? 'bg-blue-600 text-white shadow'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Clock className="h-4 w-4" />
          <span>{lang === 'ar' ? 'العام ضد الساعات المعتمدة ⚖️' : 'General vs Credit ⚖️'}</span>
        </button>
      </div>

      {/* SUBTAB 1: COLLEGE BYLAWS */}
      {activeSubTab === 'byLaws' ? (
        <div className="space-y-6 animate-fade-in">
          {/* College Picker Buttons Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {COLLEGES_DATA.map((col) => {
              const ColIcon = col.icon;
              const isSelected = col.id === selectedCollege;
              return (
                <button
                  key={col.id}
                  onClick={() => setSelectedCollege(col.id)}
                  className={`p-4 rounded-xl border transition text-center flex flex-col items-center justify-center gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-blue-600/10 border-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                      : 'bg-[#111114] border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <ColIcon className={`h-5 w-5 ${isSelected ? 'text-blue-400' : 'text-slate-500'}`} />
                  <div className="text-xs font-bold leading-tight">{col.name}</div>
                  <div className="text-[9px] text-slate-500 font-mono tracking-wide">{col.ename}</div>
                </button>
              );
            })}
          </div>

          {/* Guide Content Display */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Main Rules Column (2cols on lg) */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* General Rules */}
              <div className="bg-[#111114] border border-slate-800 rounded-xl p-6 space-y-4">
                <h3 className={`text-sm font-bold text-white border-b border-slate-850 pb-2 flex items-center gap-2 ${lang === 'ar' ? 'justify-end' : 'justify-start'}`}>
                  <span className="text-xs text-blue-400 font-bold">
                    {lang === 'ar' ? 'لائحة الضوابط الأكاديمية والعملية' : 'Academic & Practical Regulations'}
                  </span>
                  <Compass className="h-4 w-4 text-blue-400" />
                </h3>
                <ul className="space-y-3.5">
                  {activeCollege.generalRules.map((rule, idx) => (
                    <li key={idx} className={`flex items-start gap-3 ${lang === 'ar' ? 'justify-end text-right' : 'justify-start text-left'}`}>
                      <span className="text-xs text-slate-300 leading-relaxed">{rule}</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Disciplinary actions */}
              <div className="bg-[#111114] border border-slate-800 rounded-xl p-6 space-y-4">
                <h3 className={`text-sm font-bold text-red-400 border-b border-slate-850 pb-2 flex items-center gap-2 ${lang === 'ar' ? 'justify-end' : 'justify-start'}`}>
                  <span className="text-xs">{lang === 'ar' ? 'المخالفات الإدارية والعقوبة المتوقعة' : 'Administrative Offenses & Disciplinary Action'}</span>
                  <AlertCircle className="h-4 w-4 text-red-400" />
                </h3>
                <ul className="space-y-3.5">
                  {activeCollege.disciplinaryAction.map((action, idx) => (
                    <li key={idx} className={`flex items-start gap-3 bg-red-950/20 border border-red-900/10 p-3 rounded-lg ${lang === 'ar' ? 'justify-end text-right' : 'justify-start text-left'}`}>
                      <span className="text-xs text-slate-300 leading-relaxed">{action}</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Sidebar Tools Column */}
            <div className="space-y-6">
              
              {/* Tools Component */}
              <div className="bg-[#111114] border border-slate-800 rounded-xl p-6 space-y-4">
                <h3 className={`text-sm font-bold text-emerald-400 border-b border-slate-850 pb-2 flex items-center gap-2 ${lang === 'ar' ? 'justify-end' : 'justify-start'}`}>
                  <span className="text-xs">{lang === 'ar' ? 'المستلزمات والأدوات المسموحة والمطلوبة' : 'Essential Tools & Allowed Stationery'}</span>
                  <Shield className="h-4 w-4 text-emerald-400" />
                </h3>
                <div className="space-y-3">
                  {activeCollege.essentialTools.map((tool, idx) => (
                    <div key={idx} className={`flex items-center gap-3 p-3 bg-[#14141A] rounded-lg border border-slate-850 ${lang === 'ar' ? 'justify-end text-right' : 'justify-start text-left'}`}>
                      <span className="text-xs text-slate-200 font-medium">{tool}</span>
                      <div className="flex items-center justify-center w-5 h-5 bg-emerald-500/10 rounded font-mono text-[10px] text-emerald-400 font-bold shrink-0">{idx + 1}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Support and contact Info Cards */}
              <div className={`bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-xl p-6 space-y-4 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                <h4 className="text-xs font-bold text-slate-400">
                  {lang === 'ar' ? 'التواصل مع شؤون طلاب الكلية المباشر' : 'Official Academic Support Helpline'}
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  {lang === 'ar' 
                    ? 'إذا واجهت أي تعنت بخصوص قاعة الامتحانات أو فقدان بطاقة الهوية الذكية، يرجى اللجوء السريع لقسم الدعم التقني لمقررك عبر البريد:' 
                    : 'If you encounter any administrative delays, missing academic cards, or exam hall coordinates discrepancy, mail the certified dean bureau:'}
                </p>
                <div className="p-3 bg-[#0c0c0d] border border-slate-850 rounded-lg text-center font-mono text-xs text-blue-400 font-bold select-all select-text selection:bg-blue-600/20">
                  {activeCollege.contactEmail}
                </div>
                <div className="text-[10px] text-slate-500 text-center flex items-center justify-center gap-1">
                  <span>{lang === 'ar' ? 'يرجى كتابة رقمك الأكاديمي دائماً في العنوان' : 'State your Academic ID in the mail subject line'}</span>
                  <AlertCircle className="h-3 w-3 inline text-slate-500" />
                </div>
              </div>

            </div>

          </div>
        </div>
      ) : (
        /* SUBTAB 2: GENERAL VS CREDIT SYSTEM DEBATE & CALCULATOR */
        <div className="space-y-8 animate-fade-in text-right">
          
          {/* Comparison Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            
            {/* Government General Card Stack */}
            <div className="bg-[#0e0e11] border border-red-500/10 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-full blur-2xl" />
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-red-500/10 text-red-400 rounded-xl font-bold font-mono">GEN</div>
                <div>
                  <h3 className="text-md font-extrabold text-white">{lang === 'ar' ? 'النظام التقليدي العام (General)' : 'Traditional General System'}</h3>
                  <p className="text-[10px] text-slate-500">{lang === 'ar' ? 'النظام الحكومي التقليدي المدعوم للدفع الجامعية' : 'Traditional subsidized state standard program'}</p>
                </div>
              </div>
              <ul className="space-y-4">
                <li className="bg-red-950/5 border border-red-950/10 rounded-xl p-3">
                  <span className="text-xxs font-black text-red-400 uppercase tracking-widest block">{lang === 'ar' ? 'المصاريف' : 'tuition'}</span>
                  <span className="text-xs text-slate-300">{lang === 'ar' ? 'رمزية جداً، رسوم موحدة معلنة لكل الكلية (بضع مئات).' : 'Almost free. Minor symbolic registration fees.'}</span>
                </li>
                <li className="bg-red-950/5 border border-red-950/10 rounded-xl p-3">
                  <span className="text-xxs font-black text-red-400 uppercase tracking-widest block">{lang === 'ar' ? 'الجدول ونظام التسجيل' : 'flexibility'}</span>
                  <span className="text-xs text-slate-300">{lang === 'ar' ? 'إجباري ومثبت بالكامل. لا دور للطالب في اختيار أوقات المحاضرات أو الأساتذة.' : 'Rigid predetermined tables. No choice in class times or professors.'}</span>
                </li>
                <li className="bg-red-950/5 border border-red-950/10 rounded-xl p-3">
                  <span className="text-xxs font-black text-red-400 uppercase tracking-widest block">{lang === 'ar' ? 'تبعات الرسوب دراسياً' : 'fail outcome'}</span>
                  <span className="text-xs text-slate-400">{lang === 'ar' ? 'في حال الرسوب بمادتين ترفع للسنة القادمة، أما ثبات الرسوب بأكثر من مادتين فيعني إعادة السنة بالكامل بجميع مقرراتها ومحاضراتها.' : 'Fail > 2 and you repeat the whole, entire calendar year studying everything from scratch.'}</span>
                </li>
              </ul>
            </div>

            {/* Credit Hours Card Stack */}
            <div className="bg-[#0e0e11] border border-blue-500/10 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl" />
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-xl font-bold font-mono">CRD</div>
                <div>
                  <h3 className="text-md font-extrabold text-white">{lang === 'ar' ? 'نظام الساعات المعتمدة (Credit Hours)' : 'Credit Hours Academic System'}</h3>
                  <p className="text-[10px] text-slate-500">{lang === 'ar' ? 'نظام مرن قائم على الرسوم مقابل ساعات المواد' : 'Flexible academic module with cost per credit hour'}</p>
                </div>
              </div>
              <ul className="space-y-4">
                <li className="bg-blue-950/5 border border-blue-950/10 rounded-xl p-3">
                  <span className="text-xxs font-black text-blue-400 uppercase tracking-widest block">{lang === 'ar' ? 'المصاريف' : 'tuition'}</span>
                  <span className="text-xs text-slate-200">{lang === 'ar' ? 'مرتفعة، تحتسب بناء على عدد الساعات لكل فصل دراسي (عشرات الآلاف).' : 'Significant fees. Calculated directly dynamically per registered credit.'}</span>
                </li>
                <li className="bg-blue-950/5 border border-blue-950/10 rounded-xl p-3">
                  <span className="text-xxs font-black text-blue-400 uppercase tracking-widest block">{lang === 'ar' ? 'الجدول ونظام التسجيل' : 'flexibility'}</span>
                  <span className="text-xs text-slate-200">{lang === 'ar' ? 'مرونة مطلقة. تصميم الجدول وتحديد المحاضرات واختيار المشرف المناسب ذاتياً.' : 'Total flexibility in picking modules, timeslots, and preferred advisory team.'}</span>
                </li>
                <li className="bg-blue-950/5 border border-blue-950/10 rounded-xl p-3">
                  <span className="text-xxs font-black text-blue-400 uppercase tracking-widest block">{lang === 'ar' ? 'تبعات الرسوب دراسياً' : 'fail outcome'}</span>
                  <span className="text-xs text-slate-200">{lang === 'ar' ? 'لا يوجد ما يسمى بإعادة سنة! تعيد المادة المتعثرة بمفردها كصيفي (Summer) أو فصل قادم مع سداد تكلفتها مجدداً فقط.' : 'No repeating years. Relieve/retake only failed courses during Summer or next term.'}</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Detailed Bento Grid Comparison Rows */}
          <div className="bg-[#111114] border border-slate-850 rounded-2xl p-6 space-y-6">
            <div className="border-b border-slate-800 pb-4 text-center">
              <h4 className="text-sm font-black text-white">{lang === 'ar' ? 'مقارن الجداول والمميزات التفصيلية ⚖️' : 'Bilingual Feature Comparison Matrix ⚖️'}</h4>
              <p className="text-xxs text-slate-500">{lang === 'ar' ? 'جدول يوضح الفروق الأساسية في خمس نقاط مفصلية' : 'Comprehensive comparison outline across five key academic dimensions'}</p>
            </div>

            <div className="space-y-4" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              {COMPARISON_CATEGORIES.map((cat) => (
                <div key={cat.id} className="bg-[#09090c] hover:bg-slate-900/50 border border-slate-900 rounded-xl p-4 transition-colors">
                  <div className={`flex items-center gap-2 font-bold text-xs text-white pb-2 border-b border-slate-900 mb-3 ${lang === 'ar' ? 'justify-start' : 'justify-start flex-row-reverse'}`}>
                    <span className="text-xs">{cat.icon}</span>
                    <span>{lang === 'ar' ? cat.titleAr : cat.titleEn}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                    <div className="p-3 bg-red-500/5 border border-red-500/10 rounded-lg">
                      <span className="text-[10px] font-black text-red-400 block pb-1">{lang === 'ar' ? 'النظام العام (General)' : 'General System'}</span>
                      <p className="text-slate-300 leading-relaxed">{lang === 'ar' ? cat.generalAr : cat.generalEn}</p>
                    </div>
                    <div className="p-3 bg-blue-500/5 border border-blue-500/10 rounded-lg">
                      <span className="text-[10px] font-black text-blue-400 block pb-1">{lang === 'ar' ? 'الساعات المعتمدة (Credit)' : 'Credit Hours'}</span>
                      <p className="text-slate-200 leading-relaxed">{lang === 'ar' ? cat.creditAr : cat.creditEn}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Academic Risk & Cost Simulator */}
          <div className="bg-[#111114] border border-blue-500/20 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl" />
            
            <div className={`flex items-center gap-3 border-b border-slate-800 pb-4 mb-6 ${lang === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
              <div className="p-2.5 bg-blue-600/15 text-blue-400 rounded-xl shrink-0">
                <Clock className="h-5 w-5 animate-spin-slow" />
              </div>
              <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
                <h4 className="text-sm font-black text-white">{lang === 'ar' ? 'مُحاكي التعثر وتأثير المواد (الأكاديمي والمالي) 🎚️' : 'Interactive Fail & Impact Simulator 🎚️'}</h4>
                <p className="text-xxs text-slate-500">{lang === 'ar' ? 'اختر عدد المواد المتعثر فيها لتشاهد فوراً سيناريو النتيجتين والفرق المالي والزمني' : 'Choose simulated fails count to evaluate progression and cost impact side-by-side'}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              
              {/* Controls Panel */}
              <div className="bg-[#09090c] border border-slate-850 p-5 rounded-xl space-y-4">
                <span className="text-xxs font-black text-blue-400 block tracking-widest uppercase">{lang === 'ar' ? 'لوحة التحكم والمدخلات' : 'input controls'}</span>
                
                {/* College selection */}
                <div className="space-y-1">
                  <label className="block text-xxs font-extrabold text-slate-400">{lang === 'ar' ? 'الكلية الافتراضية' : 'Target College'}</label>
                  <select
                    value={simCollege}
                    onChange={(e) => setSimCollege(e.target.value as any)}
                    className={`w-full bg-[#111114] border border-slate-800 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                  >
                    <option value="engineering">{lang === 'ar' ? 'كلية الهندسة' : 'Faculty of Engineering'}</option>
                    <option value="computers">{lang === 'ar' ? 'كلية الحاسبات والمعلومات' : 'Faculty of Computers'}</option>
                    <option value="commerce">{lang === 'ar' ? 'كلية التجارة' : 'Faculty of Commerce'}</option>
                  </select>
                </div>

                {/* Number of Failed Subjects Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-xxs font-bold text-slate-400">
                    <span>{failedCount} {lang === 'ar' ? 'مواد' : 'subjects'}</span>
                    <label className="block font-sans">{lang === 'ar' ? 'عدد مواد الرسوب المقترحة:' : 'Simulated Fails Count:'}</label>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="6"
                    value={failedCount}
                    onChange={(e) => setFailedCount(parseInt(e.target.value))}
                    className="w-full accent-blue-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between font-mono text-[9px] text-slate-500">
                    <span>0 ({lang === 'ar' ? 'تفوق' : 'No fails'})</span>
                    <span>6</span>
                  </div>
                </div>

                {/* Hour rate EGP */}
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-xxs font-bold text-slate-400">
                    <span>{hourCost} EGP {lang === 'ar' ? 'للساعة' : '/ hour'}</span>
                    <label className="block font-sans">{lang === 'ar' ? 'متوسط تكلفة الساعة المعتمدة:' : 'Estimated Credit Cost:'}</label>
                  </div>
                  <input
                    type="range"
                    min="350"
                    max="1500"
                    step="50"
                    value={hourCost}
                    onChange={(e) => setHourCost(parseInt(e.target.value))}
                    className="w-full accent-emerald-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between font-mono text-[9px] text-slate-500">
                    <span>350 {lang === 'ar' ? 'ج.م' : 'EGP'}</span>
                    <span>1500 {lang === 'ar' ? 'ج.م' : 'EGP'}</span>
                  </div>
                </div>
              </div>

              {/* Simulation Output Column */}
              <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Traditional General system output */}
                <div className="bg-red-500/5 border border-red-500/10 p-5 rounded-xl flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-black text-red-400 block tracking-widest uppercase mb-1">
                      {lang === 'ar' ? 'السيناريو في النظام العام' : 'Traditional General Scenario'}
                    </span>
                    <h5 className="text-xs font-bold text-white mb-2">{lang === 'ar' ? 'الضوابط الحكومية المقررة:' : 'State Guidelines:'}</h5>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">
                      {lang === 'ar' ? simResult.generalStatusAr : simResult.generalStatusEn}
                    </p>
                  </div>
                  
                  <div className="pt-4 border-t border-red-950/20 mt-4 text-[11px] text-slate-400">
                    <span className="font-bold text-red-400 block">{lang === 'ar' ? 'التكلفة الإضافية:' : 'Extra cost:'}</span>
                    <span>{lang === 'ar' ? 'مجانية بالكامل أو رسوم طوابع تافهة (تخلفات).' : 'Almost free carrying exam fees.'}</span>
                  </div>
                </div>

                {/* Credit Hours system output */}
                <div className="bg-blue-500/5 border border-blue-500/10 p-5 rounded-xl flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-black text-blue-400 block tracking-widest uppercase mb-1">
                      {lang === 'ar' ? 'السيناريو في الساعات المعتمدة' : 'Credit Hours Scenario'}
                    </span>
                    <h5 className="text-xs font-bold text-white mb-2">{lang === 'ar' ? 'البرامج والجدولة المرنة:' : 'Flexible Module Guidelines:'}</h5>
                    <p className="text-xs text-slate-200 leading-relaxed font-sans">
                      {lang === 'ar' ? simResult.creditStatusAr : simResult.creditStatusEn}
                    </p>
                  </div>
                  
                  <div className="pt-4 border-t border-blue-950/20 mt-4 text-[11px]">
                    <span className="font-bold text-blue-400 block">{lang === 'ar' ? 'التقدير والرسوم للمواد:' : 'Approximate hours cost:'}</span>
                    <span className="text-slate-300">
                      {lang === 'ar' ? simResult.costImpactAr : simResult.costImpactEn}
                    </span>
                  </div>
                </div>

              </div>

            </div>

            {/* Simulated Verdict Card */}
            <div className="bg-[#0D0D10] border border-slate-850 p-4 rounded-xl mt-6 text-center font-sans">
              <span className="text-[10px] font-black text-amber-500 block tracking-wider uppercase mb-1">
                {lang === 'ar' ? 'الملخص والمقارنة المنطقية' : 'Simulated Verdict Analysis'}
              </span>
              <p className="text-xs text-slate-300 font-bold leading-relaxed max-w-2xl mx-auto">
                {lang === 'ar' ? simResult.verdictAr : simResult.verdictEn}
              </p>
            </div>

          </div>

          {/* Quick Informational Tip */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between gap-4" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
              <Compass className="h-4 w-4 animate-bounce" />
            </div>
            <div className={`flex-1 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
              <h5 className="text-xs font-bold text-white mb-0.5">
                {lang === 'ar' ? '💡 هل تختار جينيرال أم كريديت؟' : '💡 Which system should you choose?'}
              </h5>
              <p className="text-[10px] text-slate-500 leading-relaxed">
                {lang === 'ar' 
                  ? 'إذا كنت قادراً على الرسوم وتفضل التخصصات البينية كالحاسبات المتقدمة والبرمجيات وتبحث عن فصول دراسية بكثافة منخفضة مع حماية من خسارة السنة، فاختر "الساعات المعتمدة (Credit)". أما إن كنت تبحث عن دراسة مستقرة منخفضة التكاليف جداً وجدول موحد منظم، فالنظام "العام (General)" خيار ممتاز ومدعوم.'
                  : 'If you prioritize tailored degrees, lower student density, and fail insulation, choose "Credit Hours". If you value structured schedules, complete financial state support, choose "General".'}
              </p>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
