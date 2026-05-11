"use client";

import { useState } from "react";
import type { ReactNode } from "react";

type Lang = "en" | "ar";

const content = {
  en: {
    nav: {
      overview: "Overview",
      modules: "Modules",
      how: "How it works",
      output: "Example output",
      trust: "Trust",
      cta: "Run Diagnostic",
      toggle: "العربية",
    },
    hero: {
      badge: "AI Financial Visibility Agent",
      title: "Find the value your business is not using.",
      subtitle:
        "BadL Lens helps companies diagnose trapped cash, idle capacity, and settlement-ready opportunities before joining the BadL network.",
      support:
        "Upload or connect basic business data. BadL Lens turns it into a clear view of where value is trapped, underused, or ready for commercial review.",
      primary: "Run a Diagnostic",
      secondary: "See How It Works",
      trust:
        "Built for CEOs, CFOs, sales leaders, and procurement teams who need clearer visibility before settlement.",
      visualSmall: "Company Value Snapshot",
      visualTitle: "BadL Lens Diagnostic",
      visualBadge: "AI ranked",
      metrics: [
        ["Pending invoice exposure", "SAR 680K", "Across 14 counterparties"],
        ["Idle capacity", "26%", "Weekly underutilization"],
        ["Supplier relevance", "5", "Relationships for review"],
        ["Priority opportunities", "3", "Commercial review suggested"],
      ],
      actionsTitle: "Recommended Next Actions",
      actions: [
        "Review top receivable exposure",
        "Validate available capacity",
        "Shortlist settlement-ready relationships",
      ],
    },
    what: {
      eyebrow: "What It Does",
      title: "BadL Lens turns business data into settlement intelligence.",
      p1: "Most companies already have useful value inside their business. The challenge is knowing where it is, how much it matters, and whether it can be used.",
      p2: "BadL Lens helps leadership teams identify cash tied up in invoices, capacity that is not monetized, underused services, and commercial relationships that may support settlement.",
      beforeTitle: "Before BadL Lens",
      beforeItems: [
        "Scattered invoices",
        "Unused capacity",
        "Disconnected teams",
        "Unclear settlement potential",
      ],
      afterTitle: "After BadL Lens",
      afterItems: [
        "Clear value map",
        "Ranked opportunities",
        "Executive-ready insight",
        "Settlement-readiness view",
      ],
    },
    problem: {
      eyebrow: "The Business Problem",
      title: "Your business may have liquidity hidden outside the bank account.",
      p1: "Traditional finance tools show cash, invoices, and expenses. They do not always show usable value.",
      p2: "A company may have unpaid invoices, empty capacity, available services, or supplier relationships that could support smarter commercial outcomes.",
      p3: "BadL Lens helps make this invisible value measurable.",
      stackTitle: "Hidden Value Stack",
      stack: [
        "Receivables",
        "Capacity",
        "Services",
        "Supplier relationships",
        "Customer demand",
        "Settlement opportunities",
      ],
    },
    modules: {
      eyebrow: "Product Modules",
      title: "One diagnostic. Three layers of visibility.",
      cards: [
        {
          title: "Pending Invoices Board",
          description:
            "See which invoices are tying up cash, which counterparties matter most, and where settlement discussion may be worth exploring.",
          visual: "Invoice table with status, amount, age, counterparty, and opportunity score.",
          rows: [
            ["Counterparty", "Amount", "Age", "Score"],
            ["Client A", "SAR 180K", "74 days", "High"],
            ["Client B", "SAR 95K", "46 days", "Medium"],
            ["Client C", "SAR 240K", "91 days", "High"],
          ],
        },
        {
          title: "Idle Capacity Radar",
          description:
            "Identify underused capacity across services, inventory, rooms, seats, time, equipment, or operational availability.",
          visual: "Capacity grid showing utilization gaps across business resources.",
          rows: [
            ["Resource", "Utilization", "Gap", "Signal"],
            ["Rooms", "64%", "36%", "High"],
            ["Event space", "58%", "42%", "High"],
            ["Service hours", "71%", "29%", "Medium"],
          ],
        },
        {
          title: "Settlement Opportunity Generator",
          description:
            "BadL Lens connects financial and operational signals to surface opportunities that may be suitable for structured settlement.",
          visual: "Opportunity cards ranked by value, relevance, and settlement readiness.",
          rows: [
            ["Opportunity", "Value", "Readiness", "Next step"],
            ["Supplier offset", "SAR 120K", "High", "Review"],
            ["Capacity trade", "SAR 75K", "Medium", "Validate"],
            ["Invoice settlement", "SAR 210K", "High", "Discuss"],
          ],
        },
      ],
    },
    how: {
      eyebrow: "How It Works",
      title: "From raw business inputs to executive clarity.",
      steps: [
        [
          "01",
          "Provide Inputs",
          "Upload selected invoices, service lists, capacity data, or operational records.",
        ],
        [
          "02",
          "AI Analysis",
          "BadL Lens reviews the data to detect trapped cash, unused value, and possible settlement signals.",
        ],
        [
          "03",
          "Opportunity Mapping",
          "Opportunities are organized by value, readiness, counterparty relevance, and business priority.",
        ],
        [
          "04",
          "Executive Report",
          "Receive a clear summary showing where value is trapped and what actions may be worth exploring.",
        ],
      ],
    },
    output: {
      eyebrow: "Example Output",
      title: "What a company can see after a BadL Lens diagnostic.",
      intro: "A BadL Lens report may show:",
      bullets: [
        "SAR 680,000 in pending invoices across 14 counterparties",
        "26% underused weekly service capacity",
        "5 supplier relationships with possible settlement relevance",
        "3 high-priority opportunities for commercial review",
        "Recommended next actions for finance, sales, and procurement",
      ],
      disclaimer:
        "Example shown for illustration only. Actual results depend on the company’s data and commercial relationships.",
      reportTitle: "Executive Diagnostic Report",
      reportItems: [
        ["Trapped cash", "SAR 680K"],
        ["Capacity gap", "26%"],
        ["Supplier relevance", "5 relationships"],
        ["Priority review", "3 opportunities"],
      ],
    },
    who: {
      eyebrow: "Who Should Use It",
      title: "Built for leaders who need a clearer view of business value.",
      cards: [
        [
          "For CFOs",
          "Understand where receivables, cash pressure, and settlement opportunities intersect.",
        ],
        [
          "For CEOs",
          "See hidden value across the company before making strategic growth or liquidity decisions.",
        ],
        [
          "For Sales Leaders",
          "Identify capacity that can be converted into commercial opportunities.",
        ],
        [
          "For Procurement Teams",
          "Explore whether supplier relationships can support smarter settlement discussions.",
        ],
      ],
    },
    beforeNetwork: {
      eyebrow: "Before The Network",
      title: "BadL Lens is the first step into the BadL network.",
      p1: "A company should not join a settlement network blindly. BadL Lens helps establish the baseline first.",
      questions: [
        "What value exists?",
        "Where is it trapped?",
        "Which opportunities are real?",
        "Which relationships may support settlement?",
      ],
      p2: "Once the company understands its value map, BadL can help structure the next step.",
      path: ["Visibility", "Opportunity", "Settlement", "Network"],
    },
    trust: {
      eyebrow: "Trust & Privacy",
      title: "Designed for sensitive business data.",
      p1: "BadL Lens is designed for controlled business diagnostics. The product focuses on visibility, opportunity mapping, and structured review.",
      p2: "It does not execute settlement without commercial acceptance. It does not treat opportunities as cash, investment products, or speculative assets.",
      items: [
        "Controlled diagnostic process",
        "Business-data-first approach",
        "No speculative token language",
        "Human review for sensitive opportunities",
        "Designed for finance and legal alignment",
        "Clear separation between diagnosis and settlement execution",
      ],
    },
    final: {
      title: "Start with visibility.",
      subtitle:
        "Run a BadL Lens diagnostic and see where your business may have trapped cash, idle capacity, and settlement-ready opportunities.",
      primary: "Run a Diagnostic",
      secondary: "Book a Briefing",
    },
  },

  ar: {
    nav: {
      overview: "نظرة عامة",
      modules: "الوحدات",
      how: "كيف يعمل",
      output: "مثال التقرير",
      trust: "الثقة",
      cta: "ابدأ التشخيص",
      toggle: "English",
    },
    hero: {
      badge: "وكيل رؤية مالية مدعوم بالذكاء الاصطناعي",
      title: "اكتشف القيمة التي لا تستخدمها شركتك.",
      subtitle:
        "BadL Lens يساعد الشركات على تشخيص النقد المحبوس، والطاقة غير المستغلة، وفرص التسوية الجاهزة قبل الانضمام إلى شبكة BadL.",
      support:
        "ارفع أو اربط بيانات تجارية أساسية. يحولها BadL Lens إلى رؤية واضحة لأماكن القيمة المحبوسة، أو غير المستغلة، أو الجاهزة للمراجعة التجارية.",
      primary: "ابدأ التشخيص",
      secondary: "شاهد كيف يعمل",
      trust:
        "مصمم للرؤساء التنفيذيين، والمدراء الماليين، وقادة المبيعات، وفرق المشتريات الذين يحتاجون إلى رؤية أوضح قبل التسوية.",
      visualSmall: "لقطة قيمة الشركة",
      visualTitle: "تشخيص BadL Lens",
      visualBadge: "مرتبة بالذكاء الاصطناعي",
      metrics: [
        ["انكشاف الفواتير المعلّقة", "680K ر.س", "عبر 14 طرفاً تجارياً"],
        ["الطاقة غير المستغلة", "26%", "فجوة استخدام أسبوعية"],
        ["أهمية الموردين", "5", "علاقات قابلة للمراجعة"],
        ["فرص ذات أولوية", "3", "مراجعة تجارية مقترحة"],
      ],
      actionsTitle: "الإجراءات المقترحة التالية",
      actions: [
        "مراجعة أعلى انكشاف في الذمم",
        "التحقق من الطاقة المتاحة",
        "اختيار العلاقات الجاهزة للتسوية",
      ],
    },
    what: {
      eyebrow: "ماذا يفعل؟",
      title: "BadL Lens يحول بيانات الأعمال إلى ذكاء تسوية.",
      p1: "معظم الشركات لديها قيمة مفيدة داخل أعمالها بالفعل. التحدي هو معرفة أين توجد هذه القيمة، وكم تساوي، وهل يمكن استخدامها.",
      p2: "يساعد BadL Lens فرق القيادة على تحديد النقد المحبوس في الفواتير، والطاقة غير المستثمرة، والخدمات غير المستخدمة، والعلاقات التجارية التي قد تدعم التسوية.",
      beforeTitle: "قبل BadL Lens",
      beforeItems: [
        "فواتير متفرقة",
        "طاقة غير مستغلة",
        "فرق غير مترابطة",
        "قابلية تسوية غير واضحة",
      ],
      afterTitle: "بعد BadL Lens",
      afterItems: [
        "خريطة قيمة واضحة",
        "فرص مرتبة حسب الأولوية",
        "رؤية جاهزة للإدارة",
        "تصور لقابلية التسوية",
      ],
    },
    problem: {
      eyebrow: "المشكلة التجارية",
      title: "قد تكون لدى شركتك سيولة مخفية خارج الحساب البنكي.",
      p1: "الأدوات المالية التقليدية تعرض النقد، والفواتير، والمصروفات. لكنها لا تُظهر دائماً القيمة القابلة للاستخدام.",
      p2: "قد تكون لدى الشركة فواتير غير محصلة، أو طاقة فارغة، أو خدمات متاحة، أو علاقات موردين يمكن أن تدعم نتائج تجارية أذكى.",
      p3: "BadL Lens يساعد على جعل هذه القيمة غير المرئية قابلة للقياس.",
      stackTitle: "طبقات القيمة المخفية",
      stack: [
        "الذمم المدينة",
        "الطاقة التشغيلية",
        "الخدمات",
        "علاقات الموردين",
        "طلب العملاء",
        "فرص التسوية",
      ],
    },
    modules: {
      eyebrow: "وحدات المنتج",
      title: "تشخيص واحد. ثلاث طبقات من الرؤية.",
      cards: [
        {
          title: "لوحة الفواتير المعلّقة",
          description:
            "اعرف أي الفواتير تحبس النقد، وأي الأطراف التجارية أكثر أهمية، وأين قد يكون من المناسب فتح نقاش تسوية.",
          visual:
            "جدول فواتير يحتوي على الحالة، والمبلغ، والعمر، والطرف المقابل، ودرجة الفرصة.",
          rows: [
            ["الطرف", "المبلغ", "العمر", "الدرجة"],
            ["عميل A", "180K ر.س", "74 يوم", "عالية"],
            ["عميل B", "95K ر.س", "46 يوم", "متوسطة"],
            ["عميل C", "240K ر.س", "91 يوم", "عالية"],
          ],
        },
        {
          title: "رادار الطاقة غير المستغلة",
          description:
            "حدد الطاقة غير المستغلة عبر الخدمات، والمخزون، والغرف، والمقاعد، والوقت، والمعدات، والتوفر التشغيلي.",
          visual:
            "شبكة طاقة تشغيلية تعرض فجوات الاستخدام عبر موارد الأعمال.",
          rows: [
            ["المورد", "الاستخدام", "الفجوة", "الإشارة"],
            ["الغرف", "64%", "36%", "عالية"],
            ["مساحة الفعاليات", "58%", "42%", "عالية"],
            ["ساعات الخدمة", "71%", "29%", "متوسطة"],
          ],
        },
        {
          title: "مولّد فرص التسوية",
          description:
            "يربط BadL Lens الإشارات المالية والتشغيلية لإظهار فرص قد تكون مناسبة للتسوية المنظمة.",
          visual:
            "بطاقات فرص مرتبة حسب القيمة، والأهمية، وجاهزية التسوية.",
          rows: [
            ["الفرصة", "القيمة", "الجاهزية", "الخطوة التالية"],
            ["موازنة مورد", "120K ر.س", "عالية", "مراجعة"],
            ["تبادل طاقة", "75K ر.س", "متوسطة", "تحقق"],
            ["تسوية فاتورة", "210K ر.س", "عالية", "نقاش"],
          ],
        },
      ],
    },
    how: {
      eyebrow: "كيف يعمل؟",
      title: "من مدخلات أعمال خام إلى وضوح تنفيذي.",
      steps: [
        [
          "01",
          "تقديم المدخلات",
          "ارفع فواتير مختارة، أو قوائم خدمات، أو بيانات طاقة، أو سجلات تشغيلية.",
        ],
        [
          "02",
          "تحليل بالذكاء الاصطناعي",
          "يراجع BadL Lens البيانات لاكتشاف النقد المحبوس، والقيمة غير المستخدمة، وإشارات التسوية المحتملة.",
        ],
        [
          "03",
          "رسم خريطة الفرص",
          "يتم تنظيم الفرص حسب القيمة، والجاهزية، وأهمية الطرف المقابل، وأولوية الأعمال.",
        ],
        [
          "04",
          "تقرير تنفيذي",
          "تحصل على ملخص واضح يوضح أين توجد القيمة المحبوسة وما الإجراءات التي تستحق المراجعة.",
        ],
      ],
    },
    output: {
      eyebrow: "مثال التقرير",
      title: "ما الذي يمكن أن تراه الشركة بعد تشخيص BadL Lens؟",
      intro: "قد يُظهر تقرير BadL Lens:",
      bullets: [
        "680,000 ر.س في فواتير معلّقة عبر 14 طرفاً تجارياً",
        "26% طاقة خدمة أسبوعية غير مستغلة",
        "5 علاقات موردين ذات صلة محتملة بالتسوية",
        "3 فرص عالية الأولوية للمراجعة التجارية",
        "إجراءات مقترحة للمالية، والمبيعات، والمشتريات",
      ],
      disclaimer:
        "المثال لغرض التوضيح فقط. النتائج الفعلية تعتمد على بيانات الشركة وعلاقاتها التجارية.",
      reportTitle: "تقرير تشخيص تنفيذي",
      reportItems: [
        ["نقد محبوس", "680K ر.س"],
        ["فجوة الطاقة", "26%"],
        ["أهمية الموردين", "5 علاقات"],
        ["مراجعة ذات أولوية", "3 فرص"],
      ],
    },
    who: {
      eyebrow: "لمن هو مناسب؟",
      title: "مصمم للقادة الذين يحتاجون رؤية أوضح لقيمة الأعمال.",
      cards: [
        [
          "للمدراء الماليين",
          "فهم أين تتقاطع الذمم المدينة، وضغط النقد، وفرص التسوية.",
        ],
        [
          "للرؤساء التنفيذيين",
          "رؤية القيمة المخفية داخل الشركة قبل اتخاذ قرارات نمو أو سيولة استراتيجية.",
        ],
        [
          "لقادة المبيعات",
          "تحديد الطاقة التي يمكن تحويلها إلى فرص تجارية.",
        ],
        [
          "لفرق المشتريات",
          "استكشاف ما إذا كانت علاقات الموردين يمكن أن تدعم نقاشات تسوية أذكى.",
        ],
      ],
    },
    beforeNetwork: {
      eyebrow: "قبل الشبكة",
      title: "BadL Lens هو الخطوة الأولى داخل شبكة BadL.",
      p1: "لا ينبغي أن تنضم الشركة إلى شبكة تسوية دون فهم وضعها أولاً. يساعد BadL Lens في بناء خط الأساس.",
      questions: [
        "ما القيمة الموجودة؟",
        "أين هي محبوسة؟",
        "أي الفرص واقعية؟",
        "أي العلاقات قد تدعم التسوية؟",
      ],
      p2: "بعد أن تفهم الشركة خريطة قيمتها، يستطيع BadL المساعدة في هيكلة الخطوة التالية.",
      path: ["الرؤية", "الفرصة", "التسوية", "الشبكة"],
    },
    trust: {
      eyebrow: "الثقة والخصوصية",
      title: "مصمم لبيانات الأعمال الحساسة.",
      p1: "BadL Lens مصمم لتشخيص أعمال مضبوط. يركز المنتج على الرؤية، ورسم خريطة الفرص، والمراجعة المنظمة.",
      p2: "لا ينفذ التسوية دون قبول تجاري. ولا يتعامل مع الفرص كأنها نقد، أو منتجات استثمارية، أو أصول مضاربية.",
      items: [
        "عملية تشخيص مضبوطة",
        "منهج يبدأ من بيانات الأعمال",
        "بدون لغة رموز أو مضاربة",
        "مراجعة بشرية للفرص الحساسة",
        "مصمم للتوافق المالي والقانوني",
        "فصل واضح بين التشخيص وتنفيذ التسوية",
      ],
    },
    final: {
      title: "ابدأ بالرؤية.",
      subtitle:
        "ابدأ تشخيص BadL Lens واكتشف أين قد تمتلك شركتك نقداً محبوساً، وطاقة غير مستغلة، وفرص تسوية جاهزة.",
      primary: "ابدأ التشخيص",
      secondary: "احجز جلسة تعريفية",
    },
  },
};

export default function BadLLensPage() {
  const [lang, setLang] = useState<Lang>("en");
  const t = content[lang];
  const isAr = lang === "ar";

  return (
    <main
      dir={isAr ? "rtl" : "ltr"}
      className="min-h-screen bg-[#05070D] text-white"
    >
      {/* Navigation */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="/" className="text-2xl font-semibold tracking-tight">
          BadL<span className="text-white/40"> Lens</span>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-white/60 md:flex">
          <a href="#overview" className="hover:text-white">
            {t.nav.overview}
          </a>
          <a href="#modules" className="hover:text-white">
            {t.nav.modules}
          </a>
          <a href="#how-it-works" className="hover:text-white">
            {t.nav.how}
          </a>
          <a href="#output" className="hover:text-white">
            {t.nav.output}
          </a>
          <a href="#trust" className="hover:text-white">
            {t.nav.trust}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(isAr ? "en" : "ar")}
            className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/80 transition hover:border-white/30 hover:text-white"
          >
            {t.nav.toggle}
          </button>

          <a
            href="#diagnostic"
            className="hidden rounded-full border border-white/15 px-5 py-2 text-sm font-medium text-white/80 transition hover:border-white/30 hover:text-white sm:inline-flex"
          >
            {t.nav.cta}
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-16 lg:grid-cols-2 lg:pt-24">
        <div>
          <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/60">
            {t.hero.badge}
          </div>

          <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white md:text-7xl">
            {t.hero.title}
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70 md:text-xl">
            {t.hero.subtitle}
          </p>

          <p className="mt-5 max-w-xl text-base leading-7 text-white/45">
            {t.hero.support}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#diagnostic"
              className="rounded-full bg-white px-7 py-3 text-center text-sm font-semibold text-[#05070D] transition hover:bg-white/90"
            >
              {t.hero.primary}
            </a>

            <a
              href="#how-it-works"
              className="rounded-full border border-white/15 px-7 py-3 text-center text-sm font-semibold text-white/85 transition hover:border-white/30 hover:text-white"
            >
              {t.hero.secondary}
            </a>
          </div>

          <p className="mt-6 text-sm text-white/40">{t.hero.trust}</p>
        </div>

        {/* Hero Visual */}
        <div className="relative">
          <div className="absolute inset-0 rounded-[2rem] bg-blue-500/20 blur-3xl" />

          <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 shadow-2xl backdrop-blur">
            <div className="rounded-[1.5rem] border border-white/10 bg-[#080B12] p-5">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-white/40">{t.hero.visualSmall}</p>
                  <h3 className="mt-1 text-xl font-semibold">
                    {t.hero.visualTitle}
                  </h3>
                </div>
                <div className="rounded-full bg-blue-500/15 px-3 py-1 text-xs text-blue-200">
                  {t.hero.visualBadge}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {t.hero.metrics.map(([label, value, note]) => (
                  <MetricCard
                    key={label}
                    label={label}
                    value={value}
                    note={note}
                  />
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="mb-4 text-sm font-medium text-white/70">
                  {t.hero.actionsTitle}
                </p>
                <div className="space-y-3">
                  {t.hero.actions.map((action) => (
                    <ActionItem key={action} text={action} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What It Does */}
      <section
        id="overview"
        className="border-y border-white/10 bg-white/[0.02] py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <Eyebrow>{t.what.eyebrow}</Eyebrow>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              {t.what.title}
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/60">{t.what.p1}</p>
            <p className="mt-5 text-lg leading-8 text-white/60">{t.what.p2}</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <BeforeAfterCard title={t.what.beforeTitle} items={t.what.beforeItems} muted />
            <BeforeAfterCard title={t.what.afterTitle} items={t.what.afterItems} />
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2">
        <div>
          <Eyebrow>{t.problem.eyebrow}</Eyebrow>
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            {t.problem.title}
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/60">
            {t.problem.p1}
          </p>
          <p className="mt-5 text-lg leading-8 text-white/60">
            {t.problem.p2}
          </p>
          <p className="mt-5 text-lg leading-8 text-white/65">
            {t.problem.p3}
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
          <h3 className="text-2xl font-semibold">{t.problem.stackTitle}</h3>
          <div className="mt-6 space-y-3">
            {t.problem.stack.map((item, index) => (
              <StackItem key={item} index={index + 1} text={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section
        id="modules"
        className="border-y border-white/10 bg-white/[0.02] py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <Eyebrow>{t.modules.eyebrow}</Eyebrow>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              {t.modules.title}
            </h2>
          </div>

          <div className="mt-14 space-y-6">
            {t.modules.cards.map((module, index) => (
              <ModuleSection
                key={module.title}
                index={index + 1}
                title={module.title}
                description={module.description}
                visual={module.visual}
                rows={module.rows}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-3xl">
          <Eyebrow>{t.how.eyebrow}</Eyebrow>
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            {t.how.title}
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-4">
          {t.how.steps.map(([number, title, description]) => (
            <StepCard
              key={number}
              number={number}
              title={title}
              description={description}
            />
          ))}
        </div>
      </section>

      {/* Example Output */}
      <section
        id="output"
        className="border-y border-white/10 bg-white/[0.02] py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <Eyebrow>{t.output.eyebrow}</Eyebrow>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              {t.output.title}
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/60">
              {t.output.intro}
            </p>

            <div className="mt-7 space-y-4">
              {t.output.bullets.map((item) => (
                <Bullet key={item} text={item} />
              ))}
            </div>

            <p className="mt-7 text-sm leading-6 text-white/35">
              {t.output.disclaimer}
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
            <div className="rounded-[1.5rem] bg-[#080B12] p-5">
              <h3 className="text-2xl font-semibold">
                {t.output.reportTitle}
              </h3>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {t.output.reportItems.map(([label, value]) => (
                  <ReportCard key={label} label={label} value={value} />
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="h-3 w-2/3 rounded-full bg-white/10" />
                <div className="mt-3 h-3 w-full rounded-full bg-white/10" />
                <div className="mt-3 h-3 w-5/6 rounded-full bg-white/10" />
                <div className="mt-3 h-3 w-1/2 rounded-full bg-blue-400/20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Should Use */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-4xl">
          <Eyebrow>{t.who.eyebrow}</Eyebrow>
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            {t.who.title}
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-4">
          {t.who.cards.map(([title, description]) => (
            <AudienceCard key={title} title={title} description={description} />
          ))}
        </div>
      </section>

      {/* Before Network */}
      <section className="border-y border-white/10 bg-white/[0.02] py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <Eyebrow>{t.beforeNetwork.eyebrow}</Eyebrow>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              {t.beforeNetwork.title}
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/60">
              {t.beforeNetwork.p1}
            </p>

            <div className="mt-7 space-y-4">
              {t.beforeNetwork.questions.map((item) => (
                <Bullet key={item} text={item} />
              ))}
            </div>

            <p className="mt-7 text-lg leading-8 text-white/60">
              {t.beforeNetwork.p2}
            </p>
          </div>

          <div className="flex items-center">
            <div className="w-full rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
              <div className="grid gap-4">
                {t.beforeNetwork.path.map((item, index) => (
                  <PathItem key={item} index={index + 1} text={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section id="trust" className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2">
        <div>
          <Eyebrow>{t.trust.eyebrow}</Eyebrow>
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            {t.trust.title}
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/60">{t.trust.p1}</p>
          <p className="mt-5 text-lg leading-8 text-white/60">{t.trust.p2}</p>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
          <div className="grid gap-4">
            {t.trust.items.map((item) => (
              <TrustItem key={item} title={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="diagnostic" className="px-6 pb-24">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-white/[0.05] px-6 py-16 text-center md:px-12">
          <h2 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
            {t.final.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/60">
            {t.final.subtitle}
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="mailto:abdullah@badl.sa"
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#05070D] transition hover:bg-white/90"
            >
              {t.final.primary}
            </a>

            <a
              href="mailto:abdullah@badl.sa"
              className="rounded-full border border-white/15 px-7 py-3 text-sm font-semibold text-white/85 transition hover:border-white/30 hover:text-white"
            >
              {t.final.secondary}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-blue-200/70">
      {children}
    </p>
  );
}

function MetricCard({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <p className="text-sm text-white/40">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-blue-200/70">{note}</p>
    </div>
  );
}

function ActionItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
      <div className="h-2 w-2 shrink-0 rounded-full bg-blue-300" />
      <p className="text-sm text-white/60">{text}</p>
    </div>
  );
}

function BeforeAfterCard({
  title,
  items,
  muted = false,
}: {
  title: string;
  items: string[];
  muted?: boolean;
}) {
  return (
    <div
      className={`rounded-[1.5rem] border border-white/10 p-6 ${
        muted ? "bg-white/[0.025]" : "bg-blue-500/10"
      }`}
    >
      <h3 className="text-xl font-semibold">{title}</h3>
      <div className="mt-5 space-y-3">
        {items.map((item) => (
          <div key={item} className="rounded-xl border border-white/10 bg-[#080B12] p-3 text-sm text-white/60">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function StackItem({ index, text }: { index: number; text: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#080B12] p-4">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-sm text-blue-100">
        {index}
      </div>
      <p className="text-white/70">{text}</p>
    </div>
  );
}

function ModuleSection({
  index,
  title,
  description,
  visual,
  rows,
}: {
  index: number;
  title: string;
  description: string;
  visual: string;
  rows: string[][];
}) {
  return (
    <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 lg:grid-cols-2">
      <div>
        <p className="text-sm text-blue-200/60">0{index}</p>
        <h3 className="mt-4 text-3xl font-semibold">{title}</h3>
        <p className="mt-5 text-lg leading-8 text-white/60">{description}</p>
        <p className="mt-5 text-sm leading-6 text-white/35">{visual}</p>
      </div>

      <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#080B12]">
        {rows.map((row, rowIndex) => (
          <div
            key={row.join("-")}
            className={`grid grid-cols-4 gap-3 border-b border-white/10 p-4 text-sm last:border-b-0 ${
              rowIndex === 0 ? "bg-white/[0.04] text-white/80" : "text-white/55"
            }`}
          >
            {row.map((cell) => (
              <div key={cell} className="truncate">
                {cell}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function StepCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6">
      <p className="text-sm text-blue-200/60">{number}</p>
      <h3 className="mt-5 text-xl font-semibold">{title}</h3>
      <p className="mt-4 text-sm leading-6 text-white/50">{description}</p>
    </div>
  );
}

function Bullet({ text }: { text: string }) {
  return (
    <div className="flex gap-3 text-white/65">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-300" />
      <p>{text}</p>
    </div>
  );
}

function ReportCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <p className="text-sm text-white/40">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </div>
  );
}

function AudienceCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-[#080B12] p-6">
      <div className="mb-5 h-10 w-10 rounded-full bg-blue-500/15" />
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-4 text-sm leading-6 text-white/50">{description}</p>
    </div>
  );
}

function PathItem({ index, text }: { index: number; text: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#080B12] p-5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-sm text-blue-100">
        {index}
      </div>
      <p className="text-lg font-medium text-white/80">{text}</p>
    </div>
  );
}

function TrustItem({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#080B12] p-4">
      <div className="h-9 w-9 shrink-0 rounded-full bg-blue-500/15" />
      <p className="text-sm text-white/70">{title}</p>
    </div>
  );
}