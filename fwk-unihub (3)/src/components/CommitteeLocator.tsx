/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ExamCommittee } from '../types';
import { 
  MapPin, ShieldAlert, Navigation, Search, 
  Map, Printer, Compass, Calendar, Clock, Sparkles, Grid, Eye, AlertCircle
} from 'lucide-react';
import { menoufiaExams } from '../data';

interface CommitteeLocatorProps {
  committeeData: ExamCommittee | null;
  studentName: string;
}

export default function CommitteeLocator({ committeeData, studentName }: CommitteeLocatorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState('');
  const [searching, setSearching] = useState(false);
  const [highlightedPoint, setHighlightedPoint] = useState<number | null>(null);

  // Switch between Campus map paths and Exam Room Seats plan
  const [viewMode, setViewMode] = useState<'campus' | 'hallSeats'>('hallSeats');

  const [selectedLevel, setSelectedLevel] = useState<string>('المستوى الثالث');
  const [selectedDept, setSelectedDept] = useState<string>('all');

  // Interactive selected room seat inside the floor plan
  const [selectedDeskDetails, setSelectedDeskDetails] = useState<any>(null);

  // Synchronize level and department with logged in student if applicable
  useEffect(() => {
    if (committeeData) {
      // Find matching exam block if exists to set level
      const matching = menoufiaExams.find(ex => ex.subject.toLowerCase().includes(committeeData.hallName.toLowerCase()) || committeeData.college?.includes(ex.level));
      if (matching) {
        setSelectedLevel(matching.level);
        if (matching.department !== 'عام') {
          setSelectedDept(matching.department);
        }
      } else {
        // Fallback checks
        if (committeeData.buildingName?.includes('الرابع') || committeeData.floor?.includes('الرابع')) {
          setSelectedLevel('المستوى الرابع');
        } else if (committeeData.buildingName?.includes('الثاني') || committeeData.floor?.includes('الثاني')) {
          setSelectedLevel('المستوى الثالث');
        } else if (committeeData.buildingName?.includes('الأول') || committeeData.floor?.includes('الأول')) {
          setSelectedLevel('المستوى الثاني');
        } else if (committeeData.buildingName?.includes('الأرضي') || committeeData.floor?.includes('الأرضي')) {
          setSelectedLevel('المستوى الأول');
        }
      }
    }
  }, [committeeData]);

  // Filter exams by selected level and department
  const filteredExams = menoufiaExams.filter(exam => {
    const matchesLevel = exam.level === selectedLevel;
    const matchesDept = selectedDept === 'all' || exam.department === 'عام' || exam.department === selectedDept;
    return matchesLevel && matchesDept;
  });

  const [activeExam, setActiveExam] = useState<any>(() => {
    if (committeeData) {
      return committeeData;
    }
    // Default to first Level 3 exam
    return {
      ...menoufiaExams.find(ex => ex.level === 'المستوى الثالث') || menoufiaExams[0],
      studentId: "123456",
      studentName: studentName || "فتحي الكيلاني",
      nationalId: "29904250109876",
      instructions: [
        "يرجى الحضور قبل موعد الامتحان بـ 30 دقيقة على الأقل.",
        "ممنوع استخدام الهاتف المحمول أو الساعات الذكية تماماً في اللجنة.",
        "احرص على إحضار الحاسب المحمول الشخصي إذا تطلب الامتحان العملي ذلك."
      ]
    };
  });

  // Sync activeExam if level/filteredExams changes and current activeExam is not in list
  useEffect(() => {
    if (filteredExams.length > 0 && !committeeData) {
      // Only swap if current activeExam's level does not match selectedLevel
      if (activeExam?.level && activeExam.level !== selectedLevel) {
        setActiveExam({
          ...filteredExams[0],
          studentId: "123456",
          studentName: studentName || "فتحي الكيلاني",
          nationalId: "29904250109876",
          instructions: [
            "يرجى الحضور قبل موعد الامتحان بـ 30 دقيقة على الأقل.",
            "ممنوع استخدام الهاتف المحمول أو الساعات الذكية تماماً في اللجنة.",
            "احرص على إحضار الحاسب المحمول الشخصي إذا تطلب الامتحان العملي ذلك."
          ]
        });
      }
    }
  }, [selectedLevel, filteredExams, studentName, committeeData]);

  const handleSearchHall = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setSearching(true);
    setSearchResult('');
    
    try {
      const response = await fetch('/api/find-hall', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: searchQuery,
          college: activeExam?.college || 'الكلية'
        })
      });

      const data = await response.json();
      setSearchResult(data.text);
    } catch (err) {
      setSearchResult('فشل في العثور على المسار الملاحي بدقة، يرجى التوجه لمبنى شؤون الطلاب الرئيسي للاستعلام.');
    } finally {
      setSearching(false);
    }
  };

  const triggerPrint = () => {
    window.print();
  };

  // SVG dimensions for the interactive vector map
  const svgWidth = 600;
  const svgHeight = 400;

  // Render Seats Grid dynamic calculation
  // Let's draw 5 rows * 6 columns of exam seats
  const totalRows = 5;
  const totalCols = 6;
  const seatGrid: any[] = [];
  
  // Custom hash function to calculate seat coordinates based on Seat Number
  const getStudentSeatIndex = (seatNumString: string) => {
    const rawDigits = seatNumString.replace(/[^0-9]/g, '');
    const num = parseInt(rawDigits || '12', 10);
    const colIdx = num % totalCols;
    const rowIdx = (Math.floor(num / totalCols)) % totalRows;
    return { row: rowIdx, col: colIdx };
  };

  const targetSeat = getStudentSeatIndex(activeExam?.seatNumber || '14502/ج');

  for (let r = 0; r < totalRows; r++) {
    for (let c = 0; c < totalCols; c++) {
      const isTarget = r === targetSeat.row && c === targetSeat.col;
      const seatNo = (r * totalCols + c + 14500).toString();
      
      let status: 'occupied' | 'target' | 'available' = 'occupied';
      if (isTarget) {
        status = 'target';
      } else if ((r + c) % 4 === 1) {
        status = 'available';
      }

      seatGrid.push({
        id: `seat_${r}_${c}`,
        row: r + 1,
        col: c + 1,
        seatNumber: seatNo,
        status,
        studentName: isTarget ? studentName || "فتحي الكيلاني" : undefined,
        instructions: isTarget ? "مقعد المراجعة للجنة" : "مقعد لجنة مبرمجة"
      });
    }
  }

  return (
    <div id="committee_locator_wrapper" className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans text-right">
      
      {/* Visual Vector SVG Campus Map and Navigation */}
      <div id="committee_map_col" className="lg:col-span-12 xl:col-span-7 space-y-6">
        
        <div className="bg-[#14141A] p-6 rounded-3xl border border-slate-800 shadow-md space-y-5">
          
          {/* Main Controls & Mapping switcher tab */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-slate-850 pb-4">
            
            {/* Toggle maps */}
            <div className="flex items-center gap-2 bg-[#0D0D10] p-1 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setViewMode('campus')}
                className={`py-1.5 px-3 rounded-lg text-xxs font-bold transition-all cursor-pointer ${
                  viewMode === 'campus'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                خريطة الحرم والمباني 🗺️
              </button>
              <button
                type="button"
                onClick={() => setViewMode('hallSeats')}
                className={`py-1.5 px-3 rounded-lg text-xxs font-bold transition-all cursor-pointer ${
                  viewMode === 'hallSeats'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                مخطط قاعات لجان الكلية (المقاعد) 🪑
              </button>
            </div>

            <div className="flex items-center gap-2 justify-end">
              <h3 className="font-extrabold text-white text-base">المرشد والمخطط الملاحي للجان</h3>
              <div className="w-8 h-8 bg-blue-600/10 text-blue-400 rounded-lg flex items-center justify-center border border-blue-500/20">
                <Map className="h-4.5 w-4.5" />
              </div>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between text-right gap-3">
            <button
              type="button"
              onClick={triggerPrint}
              className="bg-[#0D0D10] hover:bg-slate-900 border border-slate-805 hover:border-slate-700 text-slate-300 py-2 px-4 rounded-xl text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Printer className="h-4 w-4 text-blue-400" />
              <span>استخراج وطباعة مخطط اللجنة</span>
            </button>
            <div className="text-right">
              <span className="text-slate-400 text-xs font-semibold">
                عقد اللجنة: <strong className="text-blue-400 font-bold">{activeExam?.hallName}</strong>
              </span>
            </div>
          </div>

          {/* Map display box according to active tab */}
          {viewMode === 'campus' ? (
            /* --- CAMPUS BUILDINGS VIEW MAP --- */
            <div className="relative border border-slate-800 rounded-2xl overflow-hidden bg-[#09090D] flex flex-col justify-center items-center shadow-inner">
              
              <svg 
                viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
                className="w-full h-auto text-slate-600 select-none max-h-[380px]"
              >
                {/* Background Map Grid Pattern */}
                <defs>
                  <pattern id="map_grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(51, 65, 85, 0.1)" strokeWidth="1" />
                  </pattern>
                  
                  {/* Glow/Pulse effects for line and committee desk */}
                  <filter id="route_glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                <rect width="100%" height="100%" fill="url(#map_grid)" />

                {/* Central Greenery */}
                <ellipse cx="300" cy="200" rx="90" ry="50" fill="rgba(16, 185, 129, 0.05)" stroke="rgba(16, 185, 129, 0.15)" strokeWidth="1.5" />
                <text x="300" y="205" fill="rgba(16, 185, 129, 0.4)" fontSize="11" textAnchor="middle" className="font-semibold">ساحة المسلة والحدائق المركزية</text>

                {/* Campus Boundary Walls */}
                <rect x="5" y="5" width="590" height="390" rx="10" fill="none" stroke="rgba(148, 163, 184, 0.05)" strokeWidth="3" />

                {/* Mapped University Buildings (Blocks) */}
                <rect x="20" y="340" width="80" height="40" rx="6" fill="#14141A" stroke="rgba(71, 85, 105, 0.4)" />
                <text x="60" y="364" fill="rgba(148, 163, 184, 0.6)" fontSize="10" textAnchor="middle">البوابة الرئيسية 1</text>

                <rect x="15" y="20" width="80" height="40" rx="6" fill="#14141A" stroke="rgba(71, 85, 105, 0.4)" />
                <text x="55" y="44" fill="rgba(148, 163, 184, 0.6)" fontSize="10" textAnchor="middle">البوابة الفرعية</text>

                <rect x="420" y="30" width="130" height="60" rx="8" fill="#14141A" stroke="rgba(100, 116, 139, 0.3)" />
                <text x="485" y="55" fill="#cbd5e1" fontSize="11" textAnchor="middle" className="font-bold">المبنى الإداري والمالي</text>
                <text x="485" y="75" fill="#94a3b8" fontSize="9" textAnchor="middle">رئاسة الكلية وشؤون الطلاب</text>

                <rect x="410" y="300" width="160" height="70" rx="8" fill="#14141A" stroke="rgba(100, 116, 139, 0.3)" />
                <text x="490" y="328" fill="#cbd5e1" fontSize="11" textAnchor="middle" className="font-bold">مجمع المدرجات المركزي</text>
                <text x="490" y="350" fill="#94a3b8" fontSize="9" textAnchor="middle">قاعات الامتحان والمعامل د/هـ</text>

                <rect x="180" y="40" width="150" height="50" rx="6" fill="#14141A" stroke="rgba(71, 85, 105, 0.3)" />
                <text x="255" y="70" fill="rgba(148, 163, 184, 0.6)" fontSize="10" textAnchor="middle">المجمع الجنوبي للأبحاث</text>

                {/* Interactive highlighted path overlay */}
                {activeExam && activeExam.mapPathPoints && activeExam.mapPathPoints.length > 0 && (
                  <>
                    <path 
                      d={activeExam.mapPathPoints.reduce((acc: string, p: any, idx: number) => {
                        return acc + (idx === 0 ? `M ${p.x * 6} ${p.y * 4}` : ` L ${p.x * 6} ${p.y * 4}`);
                      }, '')}
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      filter="url(#route_glow)"
                      className="animate-pulse"
                    />
                    <path 
                      d={activeExam.mapPathPoints.reduce((acc: string, p: any, idx: number) => {
                        return acc + (idx === 0 ? `M ${p.x * 6} ${p.y * 4}` : ` L ${p.x * 6} ${p.y * 4}`);
                      }, '')}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2.5"
                      strokeDasharray="8 6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {activeExam.mapPathPoints.map((pt: any, idx: number) => {
                      const isLast = idx === activeExam.mapPathPoints.length - 1;
                      const isFirst = idx === 0;

                      return (
                        <g 
                          key={idx} 
                          className="cursor-pointer transition duration-300"
                          onMouseEnter={() => setHighlightedPoint(idx)}
                          onMouseLeave={() => setHighlightedPoint(null)}
                        >
                          <circle 
                            cx={pt.x * 6} 
                            cy={pt.y * 4} 
                            r={isLast ? "11" : (highlightedPoint === idx ? "8" : "6")} 
                            fill={isLast ? "#ef4444" : (isFirst ? "#10b981" : "#3b82f6")}
                          />
                          {isLast && (
                            <circle 
                              cx={pt.x * 6} 
                              cy={pt.y * 4} 
                              r="18" 
                              fill="none" 
                              stroke="#ef4444" 
                              strokeWidth="1.5" 
                              className="animate-ping opacity-60" 
                            />
                          )}
                          <circle cx={pt.x * 6} cy={pt.y * 4} r="3" fill="#ffffff" />
                        </g>
                      );
                    })}
                  </>
                )}
              </svg>
              
              <div className="absolute bottom-3 right-3 bg-[#0D0D10]/95 border border-slate-805 p-2.5 rounded-xl text-xxs flex items-center gap-1.5 text-slate-350 max-w-[215px] backdrop-blur-sm">
                <Compass className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                <span>قم بالوقوف على نقاط الخريطة لتتبع خطواتك نحو اللجنة بمبنى الكلية د/هـ.</span>
              </div>
            </div>
          ) : (
            /* --- DETAILED EXAM HALL PLAN SEATS MAP --- */
            <div className="border border-slate-800 rounded-2xl p-5 bg-[#09090D] space-y-5 shadow-inner">
              
              {/* Classroom header direction banners */}
              <div className="flex items-center justify-between bg-[#14141B] p-3 rounded-xl border border-slate-850">
                <span className="text-xxs text-slate-500 font-bold font-sans">بوابة الدخول للقاعة: الجناح الأيمن</span>
                <span className="text-xs text-slate-200 font-extrabold font-sans">مخطط مقاعد لجان القاعة: {activeExam?.hallName}</span>
              </div>

              {/* Graphical Simulator - Blackboard / Supervisors Stand */}
              <div className="mx-auto w-[65%] bg-blue-600/10 border border-blue-500/20 text-blue-400 py-2.5 rounded-lg text-center text-xs font-semibold shadow-inner flex items-center justify-center gap-2">
                <Grid className="h-4 w-4" />
                <span>منصة المراقبة الرئيسية والسبورة (مقدمة القاعة)</span>
              </div>

              {/* Dynamic Interactive Seat Matrix */}
              <div className="grid grid-cols-6 gap-3.5 max-w-[500px] mx-auto pt-2">
                {seatGrid.map((seat) => {
                  const isTarget = seat.status === 'target';
                  const isAvailable = seat.status === 'available';

                  return (
                    <button
                      key={seat.id}
                      type="button"
                      onClick={() => setSelectedDeskDetails(seat)}
                      className={`h-11 rounded-xl border flex flex-col items-center justify-center transition-all duration-300 relative group cursor-pointer ${
                        isTarget 
                          ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.3)] animate-pulse'
                          : isAvailable
                          ? 'bg-[#101510]/50 border-slate-800 text-slate-600 hover:border-blue-500/40'
                          : 'bg-[#101014] border-slate-850 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-[10px] font-mono font-bold leading-none">{seat.seatNumber.slice(-2)}</span>
                      <span className="text-[8px] opacity-60 leading-none mt-1">مقعد</span>
                      
                      {/* Interactive hover tooltip preview */}
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 filter drop-shadow-md bg-slate-900 border border-slate-800 py-1.5 px-2.5 rounded-md text-xxs font-sans text-slate-200 w-28 absolute hidden group-hover:block mb-2 z-20 text-center leading-relaxed">
                        {isTarget ? `مقعدك الموثق: ${activeExam?.seatNumber}` : `مقعد رقم: ${seat.seatNumber}`}
                        <br />
                        <span className="text-[9px] text-blue-400">
                          {isTarget ? 'اضغط للمزيد' : (isAvailable ? 'مقعد شاغر' : 'طالب في لجنة مقابلة')}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Map Keys indicator legends */}
              <div className="flex flex-wrap items-center justify-center gap-5 text-[10.5px] border-t border-slate-900 pt-3.5 text-slate-400">
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-md bg-emerald-600/20 border border-emerald-500 animate-pulse" />
                  <span>مقعدك المحدد للجنة ({activeExam?.seatNumber})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-md bg-[#101014] border border-slate-805" />
                  <span>مقاعد غير مخصصة لك (لجان موازية)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-md bg-[#101510] border border-slate-800/40" />
                  <span>مقاعد فارغة / شاغرة</span>
                </div>
              </div>

              {/* Selected Desk interactive info drawer */}
              {selectedDeskDetails && (
                <div className="bg-[#101014]/90 p-3.5 rounded-xl border border-slate-800 text-right space-y-1.5 text-xs animate-fade-in relative">
                  <button 
                    type="button" 
                    onClick={() => setSelectedDeskDetails(null)}
                    className="absolute left-3 top-3.5 text-slate-500 hover:text-slate-330 text-xxs font-bold"
                  >
                    إغلاق ×
                  </button>
                  <div className="text-blue-400 font-bold text-[10px]">دليل لوحة المقاعد الموثق للكلية</div>
                  <p className="text-slate-200">
                    رقم المقعد بالصفحة: <strong className="text-white">{selectedDeskDetails.seatNumber}</strong> 
                    {selectedDeskDetails.status === 'target' && <span className="text-emerald-400 font-bold mr-1">(مقعدك الحقيقي النشط !)</span>}
                  </p>
                  <p className="text-slate-400 text-xxs">
                    موقع المقعد: الصف الهيكلي {selectedDeskDetails.row} / المنفذ المزدوج العمودي {selectedDeskDetails.col} للجنة {activeExam?.college || 'الترم الحالي'}
                  </p>
                </div>
              )}

            </div>
          )}

          {/* Bottom Step list */}
          {activeExam && viewMode === 'campus' && (
            <div className="space-y-2 text-right">
              <span className="text-slate-500 text-xs font-bold font-mono uppercase tracking-wider">اتجاهات وخطوات السير للحرم الجامعي</span>
              <div className="flex flex-col gap-2">
                {activeExam.mapPathPoints.map((pt: any, idx: number) => (
                  <div 
                    key={idx} 
                    className="flex items-center gap-3 bg-[#0D0D10]/40 p-2.5 rounded-xl border border-slate-800/60 justify-end"
                  >
                    <span className="text-xs text-slate-200">{pt.label}</span>
                    <span className="text-xxs font-mono bg-[#0D0D10] border border-slate-800 text-blue-400 px-2 py-0.5 rounded-full font-bold">
                      الخطوة {idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* College Identity and Exam Committee Details Panel */}
      <div id="committee_details_col" className="lg:col-span-12 xl:col-span-5 space-y-6">
        
        {/* Verification Credentials Card */}
        {activeExam ? (
          <div className="bg-[#14141A] p-6 rounded-3xl border border-slate-800 shadow-lg space-y-5">
            
            <div className="flex items-center justify-between border-b border-slate-850 pb-3">
              <span className="text-[10px] bg-blue-600/10 text-blue-400 border border-blue-500/20 px-2' py-1 rounded-md font-bold">
                لجنة امتحانية نشطة
              </span>
              <div className="text-right">
                <h4 className="font-bold text-white text-base leading-none">{studentName || "فتحي كيلاني"}</h4>
                <span className="text-xs text-slate-400 mt-2 block">الرقم الأكاديمي: {activeExam.studentId}</span>
              </div>
            </div>

            <div className="space-y-4">
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#0D0D10] p-3.5 rounded-xl border border-slate-800/70 text-right space-y-1">
                  <span className="text-xxs text-slate-500 font-semibold block">مقر اللجنة والقاعة</span>
                  <p className="text-xs text-white font-bold leading-normal">{activeExam.hallName}</p>
                </div>
                <div className="bg-[#0D0D10] p-3.5 rounded-xl border border-slate-800/70 text-right space-y-1">
                  <span className="text-xxs text-slate-500 font-semibold block">رقم ورقة المقعد (الجلوس)</span>
                  <p className="text-sm text-blue-400 font-extrabold font-mono">{activeExam.seatNumber}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#0D0D10] p-3.5 rounded-xl border border-slate-800/70 text-right space-y-1">
                  <span className="text-xxs text-slate-500 font-semibold block">مبنى الكلية والموقع</span>
                  <p className="text-xs text-slate-200 font-bold">{activeExam.buildingName}</p>
                </div>
                <div className="bg-[#0D0D10] p-3.5 rounded-xl border border-slate-800/70 text-right space-y-1">
                  <span className="text-xxs text-slate-500 font-semibold block">الدور الهندسي للطابق</span>
                  <p className="text-xs text-slate-200 font-bold">{activeExam.floor}</p>
                </div>
              </div>

              <div className="bg-[#0D0D10] p-4 rounded-xl border border-slate-850 text-right flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 text-slate-300 font-mono text-xs font-bold font-mono">
                  <Clock className="h-4 w-4 text-emerald-400" />
                  <span>{activeExam.examTime}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-300 font-mono text-xs font-bold font-mono">
                  <Calendar className="h-4 w-4 text-blue-400" />
                  <span>{activeExam.examDate}</span>
                </div>
              </div>

            </div>

            {/* Official Instructions */}
            <div className="space-y-2">
              <h5 className="text-xs font-bold text-white flex items-center justify-end gap-1.5">
                <span>التعليمات والضوابط الرسمية للامتحان</span>
                <ShieldAlert className="h-4 w-4 text-amber-500" />
              </h5>
              <ul className="space-y-1 text-xs text-slate-400 leading-relaxed pr-1 list-disc list-inside animate-pulse">
                {activeExam.instructions && activeExam.instructions.map((inst: string, idx: number) => (
                  <li key={idx} className="text-right leading-relaxed list-none bg-[#0D0D10]/40 p-2.5 rounded-xl border border-slate-850 text-xxs block">
                    <span className="text-amber-500 font-extrabold pr-1">!</span> {inst}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        ) : (
          <div className="bg-[#14141A]/50 p-6 rounded-3xl border border-slate-850 border-dashed text-center text-slate-400 text-xs">
            تأكد من تسجيل هويتك الأكاديمية للدخول وعرض بيانات وتخطيط مقعدك.
          </div>
        )}

        {/* AI Campus Assistant Search Panel */}
        <div id="ai_campus_assistant_search" className="bg-[#14141A] p-6 rounded-3xl border border-slate-800 space-y-4 text-right">
          <div className="flex items-center gap-2 justify-end">
            <h4 className="font-bold text-white text-sm">البحث الإرشادي للكلية والمدرج</h4>
            <Sparkles className="h-4.5 w-4.5 text-blue-400 shrink-0" />
          </div>
          <p className="text-slate-400 text-xs leading-relaxed font-sans">
            أكتب اسم أي معلم أو مدرج بداخل الجامعة، وسيقوم المرشد الجامعي الذكي برسم مسار حركي إرشادي فوري لك في مدرجات الكليات.
          </p>

          <form onSubmit={handleSearchHall} className="relative flex items-center">
            <input
              type="text"
              required
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="مثال: قاعة مجلس الكلية، مدرج الهيدروليكا"
              className="w-full bg-[#0D0D10] border border-slate-800 rounded-xl px-12 py-3.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-right font-sans"
            />
            <Search className="absolute right-4 h-4 w-4 text-slate-500" />
            <button
              id="search_hall_btn"
              type="submit"
              disabled={searching}
              className="absolute left-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-3 py-1.5 rounded-lg text-xxs transition cursor-pointer"
            >
              {searching ? 'جاري...' : 'ابحث'}
            </button>
          </form>

          {/* Assistant Response Box */}
          {searchResult && (
            <div className="p-4 bg-[#09090D] border border-slate-800 rounded-xl space-y-2">
              <div className="text-[10px] text-emerald-400 font-bold font-mono">CAMPUS GUIDE DIRECTIONS</div>
              <p className="text-xs text-slate-300 leading-relaxed font-sans whitespace-pre-line text-right">
                {searchResult}
              </p>
            </div>
          )}
        </div>

      </div>

      {/* College Exam Timetable (جدول امتحانات الكلية) */}
      <div className="col-span-12 bg-[#14141A] p-6 rounded-3xl border border-slate-800 space-y-4 text-right">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between border-b border-slate-850 pb-4 gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Level Selector */}
            <div className="flex flex-col items-end gap-1">
              <span className="text-[10px] text-slate-500 font-bold">المستوى الأكاديمي (الفرقة)</span>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="bg-[#0D0D10] border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value="المستوى الأول">المستوى الأول (الفرقة الأولى)</option>
                <option value="المستوى الثاني">المستوى الثاني (الفرقة الثانية)</option>
                <option value="المستوى الثالث">المستوى الثالث (الفرقة الثالثة)</option>
                <option value="المستوى الرابع">المستوى الرابع (الفرقة الرابعة)</option>
              </select>
            </div>

            {/* Department Selector */}
            <div className="flex flex-col items-end gap-1">
              <span className="text-[10px] text-slate-500 font-bold">التخصص / القسم العلمي</span>
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="bg-[#0D0D10] border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value="all">الكل (المقررات العامة والمشتركة)</option>
                <option value="CS">علوم الحاسب (CS)</option>
                <option value="IS">نظم المعلومات (IS)</option>
                <option value="IT">تكنولوجيا المعلومات (IT)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 justify-end">
            <h3 className="font-bold text-white text-base">جدول لجان امتحانات الكلية وتوزيع المقاعد لعام 2026</h3>
            <div className="p-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-lg">
              <Calendar className="h-4.5 w-4.5" />
            </div>
          </div>
        </div>

        <p className="text-slate-400 text-xs leading-relaxed max-w-4xl font-sans">
          توزيع لجان امتحانات الكلية لـ <strong className="text-blue-400">{selectedLevel}</strong> لعام 2026. انقر فوق <strong>"عرض اللجنة والمسار 🗺️"</strong> لأي مادة دراسية ليقوم المحرك الملاحي التفاعلي بالأعلى بتخطيط الطابق وتأكيد المقعد فورياً.
        </p>

        <div className="overflow-x-auto pt-2">
          {filteredExams.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-500">
              لا توجد امتحانات مخصصة لهذا التخصص في هذا المستوى الأكاديمي حالياً. اختر تخصص آخر أو مقرر عام.
            </div>
          ) : (
            <table className="w-full text-right text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-xxs font-bold">
                  <th className="py-3 px-4 text-center">الإجراء الملاحي التفاعلي</th>
                  <th className="py-3 px-4 text-center">حالة اللجنة</th>
                  <th className="py-3 px-4 text-right">رقم المقعد</th>
                  <th className="py-3 px-4 text-right">مقر اللجنة والقاعة</th>
                  <th className="py-3 px-4 text-right">التاريخ والوقت</th>
                  <th className="py-3 px-4 text-right">المادة الدراسية</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850">
                {filteredExams.map((exam: any, idx: number) => {
                  const isSelected = activeExam?.subject === exam.subject;
                  return (
                    <tr 
                      key={idx} 
                      className={`transition-all ${
                        isSelected 
                          ? 'bg-blue-600/10 text-white font-bold' 
                          : 'text-slate-300 hover:bg-slate-900/30'
                      }`}
                    >
                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveExam({
                              ...exam,
                              studentId: committeeData?.studentId || "123456",
                              studentName: studentName || "فتحي كيلاني",
                              nationalId: committeeData?.nationalId || "29904250109876",
                              instructions: committeeData?.instructions || [
                                "يرجى الحضور قبل موعد الامتحان بـ 30 دقيقة على الأقل.",
                                "ممنوع استخدام الهاتف المحمول أو الساعات الذكية تماماً في اللجنة.",
                                "احرص على إحضار الحاسب المحمول الشخصي إذا تطلب الامتحان العملي ذلك."
                              ],
                            });
                          }}
                          className={`px-3 py-1.5 rounded-xl text-[10px] font-extrabold transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-emerald-600 text-white shadow-[0_0_8px_rgba(16,185,129,0.3)]'
                              : 'bg-blue-600/10 text-blue-400 hover:bg-blue-600 hover:text-white border border-blue-500/20'
                          }`}
                        >
                          {isSelected ? 'اللجنة نشطة بالخريطة ✓' : 'عرض اللجنة والمسار 🗺️'}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                          idx === 0 
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 animate-pulse' 
                            : 'bg-slate-800/15 text-slate-400 border border-slate-750'
                        }`}>
                          {idx === 0 ? 'اللجنة الأولى' : 'لجنة مجدولة'}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-xs text-blue-400 text-right">
                        {exam.seatNumber}
                      </td>
                      <td className="py-3 px-4 text-xs font-semibold text-right">
                        <div className="flex flex-col items-end">
                          <span>{exam.hallName}</span>
                          <span className="text-[10px] text-slate-500 font-normal">{exam.floor}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs text-right">
                        <div className="flex flex-col items-end">
                          <span className="font-mono text-[11px] text-slate-200">{exam.examDate}</span>
                          <span className="text-[10px] text-slate-400">{exam.examTime}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-extrabold text-slate-200 text-xs text-right">
                        {exam.subject}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

    </div>
  );
}
