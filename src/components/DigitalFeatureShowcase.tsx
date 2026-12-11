import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  Bot,
  Building2,
  CheckCircle2,
  FileText,
  Layers,
  Leaf,
  QrCode,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { BRAND_ASSETS } from '../data/presentationData';

/* -------------------------------------------------------------------------- */
/* 1. PROJECT DIGITAL TWIN SHOWCASE (Slide 17)                                */
/* -------------------------------------------------------------------------- */
export const ProjectDigitalTwinMockup: React.FC = () => {
  const [activeStage, setActiveStage] = useState<'foundation' | 'structure' | 'finishing'>('structure');

  const stages = {
    foundation: {
      tab: 'الأساسات',
      label: 'المرحلة 01 · الأساسات والقواعد',
      cementType: 'أسمنت مقاوم للكبريتات',
      recordedQty: '48 طن مسجل',
      status: 'مكتمل وموثق',
      note: 'تم تسجيل بيانات العزل وحماية الأساسات داخل الملف الرقمي للمشروع.',
    },
    structure: {
      tab: 'الهيكل الإنشائي',
      label: 'المرحلة 02 · الأعمدة والأسقف الخرسانية',
      cementType: 'أسمنت بورتلاندي عادي (CEM I 42.5)',
      recordedQty: '92 طن مسجل',
      status: 'قيد التنفيذ حاليًا',
      note: 'قام المقاول بتحديث سجل الصب ومتابعة حالة المشروع والمواد المستخدمة.',
    },
    finishing: {
      tab: 'التشطيبات',
      label: 'المرحلة 03 · أعمال المباني واللياسة',
      cementType: 'أسمنت أعمال البناء والتشطيب',
      recordedQty: '24 طن مخطط',
      status: 'المرحلة القادمة',
      note: 'جدول المواد مرتبط بالجدول الزمني للمرحلة التالية.',
    },
  };

  const current = stages[activeStage];

  return (
    <div className="bg-[#0B2241]/90 border border-[#C59B5F]/30 rounded-2xl p-5 shadow-2xl backdrop-blur-md text-[#F8F6F1]">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-2.5">
          <Building2 className="w-4 h-4 text-[#C59B5F]" />
          <span className="text-xs font-semibold text-[#DDBB82]">
            نموذج مقترح · <span className="ltr-inline">Project Digital Twin</span>
          </span>
        </div>
        <span className="text-[11px] text-slate-300">
          ملف مشروع سكني رقمي
        </span>
      </div>

      {/* Physical-to-Digital Twin Stage Selector */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {(['foundation', 'structure', 'finishing'] as const).map((key, idx) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveStage(key)}
            className={`text-right px-3 py-2 rounded-lg border transition-all text-xs cursor-pointer ${
              activeStage === key
                ? 'bg-[#C59B5F]/20 border-[#C59B5F] text-[#F8F6F1]'
                : 'bg-[#07162B]/60 border-white/10 text-slate-300 hover:border-[#C59B5F]/50'
            }`}
          >
            <div className="font-mono-tabular text-[10px] text-[#C59B5F]">
              0{idx + 1}
            </div>
            <div className="font-medium truncate">{stages[key].tab}</div>
          </button>
        ))}
      </div>

      {/* Isometric Architectural Twin Wireframe + Record Details */}
      <div className="grid grid-cols-12 gap-4 items-center bg-[#07162B]/80 border border-white/10 rounded-xl p-4">
        <div className="col-span-5 flex flex-col items-center justify-center border-l border-white/10 pl-3">
          <svg viewBox="0 0 180 150" className="w-full max-w-[165px]">
            <motion.polygon
              points="90,15 155,48 90,82 25,48"
              fill={activeStage === 'finishing' ? 'rgba(197,155,95,0.28)' : 'rgba(197,155,95,0.08)'}
              stroke="#C59B5F"
              strokeWidth="1.5"
              animate={{ opacity: activeStage === 'finishing' ? 1 : 0.6 }}
            />
            <motion.polygon
              points="25,48 90,82 90,118 25,84"
              fill={activeStage === 'structure' ? 'rgba(197,155,95,0.28)' : 'rgba(255,255,255,0.04)'}
              stroke="#DDBB82"
              strokeWidth="1.25"
            />
            <motion.polygon
              points="155,48 90,82 90,118 155,84"
              fill={activeStage === 'structure' ? 'rgba(197,155,95,0.18)' : 'rgba(255,255,255,0.03)'}
              stroke="#DDBB82"
              strokeWidth="1.25"
            />
            <motion.polygon
              points="25,94 90,128 155,94 90,142"
              fill={activeStage === 'foundation' ? 'rgba(197,155,95,0.45)' : 'rgba(197,155,95,0.14)'}
              stroke="#C59B5F"
              strokeWidth="1.5"
            />
          </svg>
          <span className="text-[11px] text-slate-400 mt-1 text-center">
            اختر المرحلة لاستعراض السجل
          </span>
        </div>

        <div className="col-span-7 space-y-2.5 text-xs">
          <div className="font-semibold text-[#DDBB82]">{current.label}</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-[#0B2241]/80 p-2 rounded border border-white/10">
              <div className="text-[10px] text-slate-400">نوع الأسمنت</div>
              <div className="font-medium text-white mt-0.5 leading-snug">
                {current.cementType}
              </div>
            </div>
            <div className="bg-[#0B2241]/80 p-2 rounded border border-white/10">
              <div className="text-[10px] text-slate-400">سجل المواد</div>
              <div className="font-medium text-[#DDBB82] mt-0.5">
                {current.recordedQty}
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1 text-[11px] text-slate-300">
            <span>الحالة: {current.status}</span>
            <Layers className="w-3.5 h-3.5 text-[#C59B5F]" />
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            {current.note}
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. SUSTAINABILITY & CARBON CALCULATOR SHOWCASE (Slide 18)                  */
/* -------------------------------------------------------------------------- */
export const CarbonCalculatorMockup: React.FC = () => {
  const [selectedOption, setSelectedOption] = useState<'standard' | 'blended'>('blended');

  const options = {
    standard: {
      name: 'الخيار أ · خلطة مرجعية تقليدية',
      material: 'مادة بناء تقليدية (مثال توضيحي للمقارنة)',
      quantity: '100 طن',
      relativeBar: 86,
      guidance: 'انبعاثات كربونية تقديرية أعلى للطن مقارنة بالبديل المخلوط، تُعرض لدعم وعي المهندس بالاختيارات.',
    },
    blended: {
      name: 'الخيار ب · بديل أكثر توازنًا بيئيًا',
      material: 'بديل مخلوط منخفض الأثر الكربوني (مثال توضيحي)',
      quantity: '100 طن',
      relativeBar: 62,
      guidance: 'انبعاثات كربونية تقديرية أقل للكمية المختارة مع تلبية متطلبات التطبيق الإنشائي.',
    },
  };

  const current = options[selectedOption];

  return (
    <div className="bg-white border border-[#0B2241]/15 rounded-2xl p-5 shadow-xl text-[#0B2241]">
      <div className="flex items-center justify-between border-b border-[#0B2241]/10 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Leaf className="w-4 h-4 text-[#0B2241]" />
          <span className="text-xs font-semibold text-[#0B2241]">
            مقارنة تقديرية مقترحة · <span className="ltr-inline">Carbon Calculator</span>
          </span>
        </div>
        <span className="text-[11px] text-[#646D7A]">
          نموذج تقديري استرشادي
        </span>
      </div>

      <div className="flex gap-2 mb-4">
        <button
          type="button"
          onClick={() => setSelectedOption('standard')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
            selectedOption === 'standard'
              ? 'bg-[#0B2241] text-[#F8F6F1] border-[#0B2241]'
              : 'bg-[#F4F1EA] text-[#0B2241] border-[#0B2241]/15 hover:border-[#0B2241]/40'
          }`}
        >
          مقارنة الخيار أ
        </button>
        <button
          type="button"
          onClick={() => setSelectedOption('blended')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
            selectedOption === 'blended'
              ? 'bg-[#0B2241] text-[#F8F6F1] border-[#0B2241]'
              : 'bg-[#F4F1EA] text-[#0B2241] border-[#0B2241]/15 hover:border-[#0B2241]/40'
          }`}
        >
          مقارنة الخيار ب
        </button>
      </div>

      <div className="bg-[#F4F1EA] rounded-xl p-4 border border-[#0B2241]/10 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-xs font-semibold text-[#0B2241]">
              {current.name}
            </div>
            <div className="text-[11px] text-[#4A5568] mt-0.5">
              {current.material}
            </div>
          </div>
          <span className="text-xs font-semibold text-[#9C7438]">
            {current.quantity}
          </span>
        </div>

        <div>
          <div className="flex justify-between text-[11px] text-[#4A5568] mb-1.5">
            <span>المؤشر التقديري النسبي للانبعاثات</span>
            <span className="font-semibold text-[#0B2241]">
              {selectedOption === 'standard' ? 'المستوى المرجعي' : 'أثر تقديري أقل'}
            </span>
          </div>
          <div className="w-full h-2.5 bg-[#E2DDD2] rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${current.relativeBar}%` }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className={`h-full rounded-full ${
                selectedOption === 'blended' ? 'bg-[#0B2241]' : 'bg-[#C59B5F]'
              }`}
            />
          </div>
        </div>

        <p className="text-[11px] text-[#3A4352] leading-relaxed pt-1">
          {current.guidance}
        </p>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. SMART MATERIAL TRACEABILITY SHOWCASE (Slide 19)                         */
/* -------------------------------------------------------------------------- */
export const MaterialTraceabilityMockup: React.FC = () => {
  const [selectedBatch, setSelectedBatch] = useState<'batchA' | 'batchB'>('batchA');

  const batches = {
    batchA: {
      code: 'BATCH-REF-4082',
      product: 'أسمنت بورتلاندي عادي · توريد معبأ / سائب',
      shipmentDate: 'تاريخ الشحنة المسجل',
      docs: 'بطاقة البيانات الفنية ومستندات المطابقة المرتبطة',
    },
    batchB: {
      code: 'BATCH-REF-4119',
      product: 'أسمنت مقاوم للكبريتات · لأعمال الأساسات',
      shipmentDate: 'تاريخ الشحنة المسجل',
      docs: 'النشرة الفنية وبيانات التشغيلة المعتمدة',
    },
  };

  const current = batches[selectedBatch];

  return (
    <div className="bg-[#0B2241]/95 border border-[#C59B5F]/35 rounded-2xl p-5 shadow-2xl text-[#F8F6F1] space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <QrCode className="w-4 h-4 text-[#C59B5F]" />
          <span className="text-xs font-semibold text-[#DDBB82]">
            نموذج مقترح · البحث عبر <span className="ltr-inline">QR Code</span> أو التشغيلة
          </span>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedBatch('batchA')}
            className={`px-2.5 py-1 rounded text-[11px] transition-colors cursor-pointer ${
              selectedBatch === 'batchA'
                ? 'bg-[#C59B5F] text-[#07162B] font-semibold'
                : 'bg-[#07162B] text-slate-300 border border-white/15'
            }`}
          >
            عينة تشغيلة 1
          </button>
          <button
            type="button"
            onClick={() => setSelectedBatch('batchB')}
            className={`px-2.5 py-1 rounded text-[11px] transition-colors cursor-pointer ${
              selectedBatch === 'batchB'
                ? 'bg-[#C59B5F] text-[#07162B] font-semibold'
                : 'bg-[#07162B] text-slate-300 border border-white/15'
            }`}
          >
            عينة تشغيلة 2
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4 items-center">
        <div className="col-span-4 bg-[#F4F1EA] rounded-xl p-3 flex flex-col items-center justify-center text-[#0B2241]">
          <QrCode className="w-16 h-16 text-[#0B2241] stroke-[1.5]" />
          <span className="font-mono-tabular text-[10px] font-semibold mt-2 text-[#0B2241]">
            {current.code}
          </span>
        </div>

        <div className="col-span-8 space-y-2 text-xs">
          <div className="bg-[#07162B]/80 border border-white/10 rounded-lg p-2.5">
            <div className="text-[10px] text-slate-400">بيانات المنتج</div>
            <div className="font-medium text-[#F8F6F1] mt-0.5">{current.product}</div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-[#07162B]/80 border border-white/10 rounded-lg p-2.5">
              <div className="text-[10px] text-slate-400">بيانات الشحنة</div>
              <div className="text-[#DDBB82] font-medium mt-0.5">{current.shipmentDate}</div>
            </div>
            <div className="bg-[#07162B]/80 border border-white/10 rounded-lg p-2.5">
              <div className="text-[10px] text-slate-400">المستندات الفنية</div>
              <div className="text-slate-200 font-medium mt-0.5 flex items-center gap-1">
                <FileText className="w-3 h-3 text-[#C59B5F] shrink-0" />
                <span className="truncate">سجلات مرتبطة</span>
              </div>
            </div>
          </div>
          <p className="text-[11px] text-slate-300 leading-snug">
            {current.docs} — تُعرض حسب البيانات المتاحة للشحنة.
          </p>
        </div>
      </div>

      <div className="rounded-xl overflow-hidden h-24 border border-white/10 relative">
        <img
          src={BRAND_ASSETS.smartTraceability}
          alt="عينات اختبار الأسمنت وبطاقة التتبع المعدنية"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#07162B]/85 via-transparent to-[#07162B]/60 flex items-center px-4">
          <span className="text-[11px] text-[#F8F6F1] font-medium">
            ربط الشحنة الفعلية بالمستندات الفنية وسجل التشغيلة الرقمي
          </span>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. PREDICTIVE PROJECT ALERTS SHOWCASE (Slide 20)                           */
/* -------------------------------------------------------------------------- */
export const PredictiveAlertsMockup: React.FC = () => {
  const [scenario, setScenario] = useState<'conflict' | 'resolved'>('conflict');

  return (
    <div className="bg-[#0B2241]/95 border border-[#C59B5F]/35 rounded-2xl p-5 shadow-2xl text-[#F8F6F1] space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Truck className="w-4 h-4 text-[#C59B5F]" />
          <span className="text-xs font-semibold text-[#DDBB82]">
            منظومة مقترحة · <span className="ltr-inline">Project Risk Radar</span>
          </span>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setScenario('conflict')}
            className={`px-2.5 py-1 rounded text-[11px] transition-colors cursor-pointer ${
              scenario === 'conflict'
                ? 'bg-[#C59B5F] text-[#07162B] font-semibold'
                : 'bg-[#07162B] text-slate-300 border border-white/15'
            }`}
          >
            حالة تعارض توريد
          </button>
          <button
            type="button"
            onClick={() => setScenario('resolved')}
            className={`px-2.5 py-1 rounded text-[11px] transition-colors cursor-pointer ${
              scenario === 'resolved'
                ? 'bg-[#C59B5F] text-[#07162B] font-semibold'
                : 'bg-[#07162B] text-slate-300 border border-white/15'
            }`}
          >
            حالة اتزان الجدول
          </button>
        </div>
      </div>

      {/* Supply vs Requirement Timeline */}
      <div className="space-y-2.5">
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="bg-[#07162B]/80 border border-white/10 rounded-lg p-3">
            <div className="text-[10px] text-slate-400">الاحتياج المسجل</div>
            <div className="text-sm font-semibold text-white mt-0.5">
              45 طن
            </div>
            <div className="text-[10px] text-slate-400">للمرحلة القادمة</div>
          </div>
          <div className="bg-[#07162B]/80 border border-white/10 rounded-lg p-3">
            <div className="text-[10px] text-slate-400">الكمية المتاحة / المجدولة</div>
            <div
              className={`text-sm font-semibold mt-0.5 ${
                scenario === 'conflict' ? 'text-[#DDBB82]' : 'text-emerald-300'
              }`}
            >
              {scenario === 'conflict' ? '30 طن' : '45 طن'}
            </div>
            <div className="text-[10px] text-slate-400">
              {scenario === 'conflict' ? 'تأخر في موعد التوريد' : 'التوريد متوافق'}
            </div>
          </div>
          <div className="bg-[#07162B]/80 border border-white/10 rounded-lg p-3">
            <div className="text-[10px] text-slate-400">الفارق المرصود</div>
            <div
              className={`text-sm font-semibold mt-0.5 ${
                scenario === 'conflict' ? 'text-amber-300' : 'text-emerald-300'
              }`}
            >
              {scenario === 'conflict' ? 'عجز 15 طن' : 'متوازن بالكامل'}
            </div>
            <div className="text-[10px] text-slate-400">فحص ما قبل الصب</div>
          </div>
        </div>

        {scenario === 'conflict' ? (
          <div className="bg-amber-500/10 border border-amber-400/40 rounded-xl p-3.5 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <div className="font-semibold text-amber-200">
                رسالة تنبيه مبكر لتعارض التوريد
              </div>
              <p className="text-slate-200 leading-relaxed">
                رُصد تأخر في موعد توريد مسجل أو تعارض بين الكميات المطلوبة والمتاحة، مما يتيح للمقاول التصرف مبكرًا قبل تأثر سير العمل في الموقع.
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-emerald-500/10 border border-emerald-400/40 rounded-xl p-3.5 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <div className="font-semibold text-emerald-200">
                جدول التوريد متوافق مع احتياجات المشروع
              </div>
              <p className="text-slate-200 leading-relaxed">
                الكميات المجدولة ومواعيد التسليم المسجلة متطابقة مع متطلبات المرحلة دون مخاطر تأخير مرصودة.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. TECHNICAL AI ASSISTANT SHOWCASE (Slide 21)                              */
/* -------------------------------------------------------------------------- */
export const TechnicalAiMockup: React.FC = () => {
  const [topic, setTopic] = useState<'comparison' | 'sulfate'>('comparison');

  return (
    <div className="bg-[#F8F6F1] border border-[#0B2241]/15 rounded-2xl p-5 shadow-xl text-[#0B2241] space-y-4">
      <div className="flex items-center justify-between border-b border-[#0B2241]/10 pb-3">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-[#0B2241]" />
          <span className="text-xs font-semibold text-[#0B2241]">
            مساعد مقترح · <span className="ltr-inline">Technical AI Assistant</span>
          </span>
        </div>
        <span className="text-[11px] text-[#646D7A] flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#9C7438]" />
          مستند إلى مراجع فنية معتمدة
        </span>
      </div>

      {/* Topic Switch */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTopic('comparison')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
            topic === 'comparison'
              ? 'bg-[#0B2241] text-[#F8F6F1] border-[#0B2241]'
              : 'bg-white text-[#0B2241] border-[#0B2241]/15'
          }`}
        >
          مقارنة المقاوم للكبريتات بالعادي
        </button>
        <button
          type="button"
          onClick={() => setTopic('sulfate')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
            topic === 'sulfate'
              ? 'bg-[#0B2241] text-[#F8F6F1] border-[#0B2241]'
              : 'bg-white text-[#0B2241] border-[#0B2241]/15'
          }`}
        >
          إرشادات الاستخدام الهندسي
        </button>
      </div>

      {/* Engineer Query Bubble */}
      <div className="bg-[#EAE5DA] rounded-xl p-3 text-xs text-[#0B2241]">
        <span className="font-semibold">استفسار المهندس: </span>
        {topic === 'comparison'
          ? 'ما الفرق بين الأسمنت المقاوم للكبريتات والأسمنت العادي من حيث الاستخدامات والخصائص؟'
          : 'متى يُنصح باستخدام الأسمنت المقاوم للكبريتات بدلًا من الأسمنت البورتلاندي العادي؟'}
      </div>

      {/* Structured Reference Answer */}
      <div className="bg-white border border-[#0B2241]/10 rounded-xl p-3.5 space-y-2 text-xs">
        <div className="font-semibold text-[#9C7438] text-[11px]">
          ملخص فني مستند إلى المراجع المعتمدة
        </div>
        {topic === 'comparison' ? (
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="bg-[#F4F1EA] p-2.5 rounded-lg">
              <div className="font-semibold text-[#0B2241]">الأسمنت المقاوم للكبريتات</div>
              <p className="text-[11px] text-[#3A4352] mt-1 leading-relaxed">
                يتميز بنسبة منخفضة من ألومينات ثلاثي الكالسيوم لحماية الخرسانة المعرضة للتربة أو المياه الجوفية الغنية بالأملاح والكبريتات.
              </p>
            </div>
            <div className="bg-[#F4F1EA] p-2.5 rounded-lg">
              <div className="font-semibold text-[#0B2241]">الأسمنت البورتلاندي العادي</div>
              <p className="text-[11px] text-[#3A4352] mt-1 leading-relaxed">
                مناسب للأعمال الإنشائية العامة مثل الأعمدة والأسقف والكمرات في الظروف البيئية غير العدوانية.
              </p>
            </div>
          </div>
        ) : (
          <p className="text-[#3A4352] leading-relaxed">
            يُستخدم الأسمنت المقاوم للكبريتات في الأساسات والقواعد والجدران الاستنادية الملامسة للتربة أو المياه المحتوية على كبريتات، بينما يُستخدم الأسمنت العادي في العناصر الخرسانية العامة غير المعرضة لهجوم الأملاح.
          </p>
        )}
      </div>
    </div>
  );
};
