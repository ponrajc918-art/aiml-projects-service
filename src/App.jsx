import { useState, useRef, useEffect } from "react";

// ─── Utility ────────────────────────────────────────────────────────────────
const cn = (...classes) => classes.filter(Boolean).join(" ");

// ─── Constants ───────────────────────────────────────────────────────────────
const DEMOS = [
  {
    tag: "FinDecide AI",
    title: "Financial Decision Intelligence System",
    desc: "End-to-end AI system for loan approval prediction with risk scoring, SHAP explainability, and interactive dashboard.",
    github: "https://github.com/ponrajc918-art/FinDecide-AI",
    badge: "Loan Risk · SHAP · XGBoost",
  },
  {
    tag: "FinUD",
    title: "Smart Sales Forecasting Dashboard",
    desc: "ML-based sales prediction system with Power BI dashboard for business insights and trend analysis.",
    github: "https://github.com/ponrajc918-art/FinUD",
    badge: "Time Series · Power BI · Prophet",
  },
  {
    tag: "Student AI",
    title: "AI-Based Student Performance Predictor",
    desc: "Machine learning model to predict student performance with feature analysis and rich visualisation.",
    github: "https://github.com/ponrajc918-art/AI-Smart-Analytics",
    badge: "Classification · SHAP · Streamlit",
  },
];

const DEPARTMENTS = [
  "Computer Science",
  "Information Technology",
  "Electronics & Communication",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Data Science",
  "Artificial Intelligence",
  "Other",
];

const TIERS = [
  {
    id: "starter",
    label: "Starter",
    price: "Basic",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    desc: "Perfect for straightforward ML deliverables.",
    features: ["Simple ML model", "Cleaned dataset", "Full source code", "Basic project report"],
    highlight: false,
  },
  {
    id: "intermediate",
    label: "Intermediate",
    price: "Popular",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    desc: "Most chosen — ML meets a real working UI.",
    features: ["ML model + REST API", "Basic frontend UI", "Dataset & source code", "Detailed report + demo"],
    highlight: true,
  },
  {
    id: "advanced",
    label: "Advanced",
    price: "Full Stack",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 2.625c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
      </svg>
    ),
    desc: "Production-grade system with full documentation.",
    features: ["Full ML + API + Dashboard", "Database integration", "Admin panel & analytics", "Research-grade report"],
    highlight: false,
  },
];

// ─── Glass Card ──────────────────────────────────────────────────────────────
const GlassCard = ({ children, className = "", glow = false }) => (
  <div
    className={cn(
      "rounded-2xl border transition-all duration-300",
      "bg-white/[0.05] backdrop-blur-[18px]",
      glow
        ? "border-[#0A84FF]/40 shadow-[0_0_32px_0_rgba(10,132,255,0.12)]"
        : "border-white/[0.08]",
      className
    )}
  >
    {children}
  </div>
);

// ─── Section Label ───────────────────────────────────────────────────────────
const SectionLabel = ({ children }) => (
  <span className="inline-flex items-center gap-2 text-[#0A84FF] text-xs font-semibold tracking-[0.15em] uppercase mb-3">
    <span className="w-4 h-px bg-[#0A84FF]" />
    {children}
    <span className="w-4 h-px bg-[#0A84FF]" />
  </span>
);

// ─── Hero ────────────────────────────────────────────────────────────────────
const Hero = ({ onCTA }) => (
  <section className="relative min-h-screen flex items-center px-6 md:px-16 lg:px-24 overflow-hidden">
    {/* Ambient blob */}
    <div className="absolute top-1/4 right-1/4 w-[480px] h-[480px] rounded-full bg-[#0A84FF]/[0.06] blur-[100px] pointer-events-none" />
    <div className="absolute bottom-1/4 left-1/3 w-[320px] h-[320px] rounded-full bg-[#0A84FF]/[0.04] blur-[80px] pointer-events-none" />

    <div className="relative z-10 w-full max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center py-28">
      {/* Left */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0A84FF]/10 border border-[#0A84FF]/20 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0A84FF] animate-pulse" />
          <span className="text-[#0A84FF] text-xs font-medium tracking-wide">AI/ML Projects for Final Year Students</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6">
          Final Year<br />
          <span className="text-[#0A84FF]">Project Help</span>
        </h1>

        <p className="text-[#8E8E93] text-lg leading-relaxed mb-10 max-w-md">
          Build real AI/ML projects based on your deadline — fully working, well-documented, and ready to demo.
        </p>

        <div className="flex flex-wrap gap-3 mb-10">
          {["Delivered to students", "Fast turnaround", "Real project demos"].map((t) => (
            <div key={t} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.08]">
              <svg className="w-3.5 h-3.5 text-[#0A84FF]" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
              </svg>
              <span className="text-white/70 text-xs font-medium">{t}</span>
            </div>
          ))}
        </div>

        <button
          onClick={onCTA}
          className="inline-flex items-center gap-3 bg-[#0A84FF] hover:bg-[#0A84FF]/90 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-[0_8px_32px_rgba(10,132,255,0.25)]"
        >
          Get Your Project
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </button>
      </div>

      {/* Right — mock UI card */}
      <div className="hidden md:block">
        <GlassCard className="p-6 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/40 text-xs font-mono">project_overview.py</span>
            <div className="flex gap-1.5">
              {["#FF5F57","#FEBC2E","#28C840"].map(c => (
                <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
              ))}
            </div>
          </div>
          <div className="font-mono text-xs space-y-1.5 text-white/50">
            <p><span className="text-[#0A84FF]">import</span> <span className="text-white/80">pandas</span> <span className="text-[#0A84FF]">as</span> <span className="text-white/80">pd</span></p>
            <p><span className="text-[#0A84FF]">from</span> <span className="text-white/80">sklearn.ensemble</span> <span className="text-[#0A84FF]">import</span> <span className="text-white/80">RandomForestClassifier</span></p>
            <p className="text-white/20">{'# Load & preprocess data'}</p>
            <p><span className="text-white/80">df</span> = <span className="text-white/60">pd.read_csv</span>(<span className="text-green-400/70">'data.csv'</span>)</p>
            <p><span className="text-white/80">model</span> = <span className="text-white/60">RandomForestClassifier</span>()</p>
            <p><span className="text-white/80">model</span>.<span className="text-white/60">fit</span>(<span className="text-white/80">X_train, y_train</span>)</p>
          </div>
          <div className="pt-3 border-t border-white/[0.06] grid grid-cols-3 gap-3">
            {[["Accuracy","97.4%"],["F1 Score","0.963"],["AUC","0.991"]].map(([k,v]) => (
              <div key={k} className="text-center">
                <p className="text-[#0A84FF] font-bold text-base">{v}</p>
                <p className="text-white/30 text-[10px] mt-0.5">{k}</p>
              </div>
            ))}
          </div>
        </GlassCard>
        <GlassCard className="mt-3 px-5 py-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#0A84FF]/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-[#0A84FF]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
            </svg>
          </div>
          <div>
            <p className="text-white text-xs font-semibold">Live Demo Ready</p>
            <p className="text-white/30 text-[10px]">Streamlit · FastAPI · Power BI</p>
          </div>
          <div className="ml-auto w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        </GlassCard>
      </div>
    </div>
  </section>
);

// ─── Tiers ───────────────────────────────────────────────────────────────────
const Tiers = ({ selected, onSelect, formRef }) => (
  <section className="px-6 md:px-16 lg:px-24 py-24">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <SectionLabel>What you get</SectionLabel>
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Choose Your Project Scope</h2>
        <p className="text-[#8E8E93] mt-4 text-base max-w-xl mx-auto">
          Every tier ships with clean code, a working demo, and documentation you can defend.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {TIERS.map((tier) => (
          <GlassCard
            key={tier.id}
            glow={tier.highlight}
            className={cn("p-7 flex flex-col relative overflow-hidden", tier.highlight && "md:scale-[1.03]")}
          >
            {tier.highlight && (
              <div className="absolute top-4 right-4">
                <span className="bg-[#0A84FF] text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full">
                  Most Popular
                </span>
              </div>
            )}
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-5", tier.highlight ? "bg-[#0A84FF]/20 text-[#0A84FF]" : "bg-white/[0.06] text-white/50")}>
              {tier.icon}
            </div>
            <p className="text-white/40 text-[10px] font-semibold tracking-[0.12em] uppercase mb-1">{tier.price}</p>
            <h3 className="text-white text-xl font-bold mb-3">{tier.label}</h3>
            <p className="text-[#8E8E93] text-sm mb-6 leading-relaxed">{tier.desc}</p>
            <ul className="space-y-2.5 mb-8 flex-1">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-white/70 text-sm">
                  <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#0A84FF]" viewBox="0 0 24 24" fill="currentColor">
                    <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => {
                onSelect(tier.id);
                formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={cn(
                "w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]",
                selected === tier.id
                  ? "bg-[#0A84FF] text-white shadow-[0_4px_20px_rgba(10,132,255,0.3)]"
                  : tier.highlight
                  ? "bg-[#0A84FF]/15 text-[#0A84FF] border border-[#0A84FF]/30 hover:bg-[#0A84FF]/25"
                  : "bg-white/[0.06] text-white/70 border border-white/[0.08] hover:bg-white/[0.10]"
              )}
            >
              {selected === tier.id ? "✓ Selected" : "Select This"}
            </button>
          </GlassCard>
        ))}
      </div>
    </div>
  </section>
);

// ─── Demos ───────────────────────────────────────────────────────────────────
const Demos = () => (
  <section className="px-6 md:px-16 lg:px-24 py-24 border-t border-white/[0.05]">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <SectionLabel>Real projects</SectionLabel>
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">See What Gets Built</h2>
        <p className="text-[#8E8E93] mt-4 text-base max-w-xl mx-auto">
          These are actual deliverables — not templates. Live repos, real models, real results.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {DEMOS.map((d) => (
          <GlassCard key={d.tag} className="p-7 flex flex-col hover:border-white/[0.14] transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between mb-5">
              <span className="text-[#0A84FF] font-bold text-xs tracking-wider uppercase bg-[#0A84FF]/10 px-3 py-1.5 rounded-full border border-[#0A84FF]/20">
                {d.tag}
              </span>
              <svg className="w-4 h-4 text-white/20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </div>

            <h3 className="text-white font-semibold text-base leading-snug mb-3">{d.title}</h3>
            <p className="text-[#8E8E93] text-sm leading-relaxed flex-1 mb-5">{d.desc}</p>

            <div className="mb-5 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06]">
              <p className="text-white/30 text-[10px] font-mono">{d.badge}</p>
            </div>

            <a
              href={d.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#0A84FF] text-sm font-semibold hover:gap-3 transition-all duration-200"
            >
              View on GitHub
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </a>
          </GlassCard>
        ))}
      </div>
    </div>
  </section>
);

// ─── Form ────────────────────────────────────────────────────────────────────
const MOCK_OTP = "123456";

const Form = ({ formRef, selectedTier, onTierChange }) => {
  const [fields, setFields] = useState({
    name: "", phone: "", college: "", department: "", year: "",
  });
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpError, setOtpError] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const set = (k) => (e) => setFields((p) => ({ ...p, [k]: e.target.value }));

  const sendOtp = () => {
    if (!/^[6-9]\d{9}$/.test(fields.phone)) {
      setErrors((p) => ({ ...p, phone: "Enter a valid 10-digit Indian mobile number." }));
      return;
    }
    setErrors((p) => ({ ...p, phone: "" }));
    setOtpSent(true);
    setOtpError("");
  };

  const verifyOtp = () => {
    if (otp === MOCK_OTP) { setOtpVerified(true); setOtpError(""); }
    else setOtpError("Incorrect OTP. (Hint: 123456)");
  };

  const validate = () => {
    const e = {};
    if (!fields.name.trim()) e.name = "Full name is required.";
    if (!fields.phone.trim()) e.phone = "Phone number is required.";
    if (!otpVerified) e.otp = "Please verify your phone number.";
    if (!fields.college.trim()) e.college = "College name is required.";
    if (!fields.department) e.department = "Please select your department.";
    if (!fields.year) e.year = "Please select your year.";
    if (!selectedTier) e.tier = "Please select a project type above.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setSubmitting(true);
    const tierLabel = TIERS.find((t) => t.id === selectedTier)?.label || selectedTier;
    const msg = `Hi, I'm ${fields.name} from ${fields.college}, ${fields.department}, ${fields.year} Year. I need a ${tierLabel} AI/ML project.`;
    const encoded = encodeURIComponent(msg);
    setTimeout(() => {
      setSuccess(true);
      setTimeout(() => {
        window.open(`https://wa.me/919677690323?text=${encoded}`, "_blank");
        setSubmitting(false);
      }, 2500);
    }, 500);
  };

  const inputCls = "w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#0A84FF]/50 focus:bg-white/[0.06] transition-all duration-200";
  const errCls = "text-red-400/80 text-xs mt-1.5";
  const labelCls = "block text-white/60 text-xs font-medium mb-1.5";

  if (success) return (
    <section ref={formRef} className="px-6 md:px-16 lg:px-24 py-24 border-t border-white/[0.05]">
      <div className="max-w-lg mx-auto text-center">
        <GlassCard className="p-12">
          <div className="w-16 h-16 rounded-2xl bg-green-400/10 border border-green-400/20 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-400" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="text-white text-2xl font-bold mb-2">Request Sent!</h3>
          <p className="text-[#8E8E93] text-sm">Redirecting you to WhatsApp in a moment…</p>
          <div className="mt-6 flex justify-center gap-1.5">
            {[0,1,2].map(i => (
              <div key={i} className="w-2 h-2 rounded-full bg-[#0A84FF] animate-bounce" style={{ animationDelay: `${i*0.15}s` }} />
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );

  return (
    <section ref={formRef} className="px-6 md:px-16 lg:px-24 py-24 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        {/* Left */}
        <div>
          <SectionLabel>Start here</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">Tell Us About<br />Your Project</h2>
          <p className="text-[#8E8E93] text-base leading-relaxed mb-8">
            Fill in your details and we'll connect you on WhatsApp within minutes. No calls, no spam.
          </p>
          <div className="space-y-4">
            {[
              ["Instant WhatsApp reply", "Get a direct response, no middlemen."],
              ["Deadline-first approach", "We work backwards from your submission date."],
              ["Full ownership", "All code, datasets, and reports are yours."],
            ].map(([h, d]) => (
              <div key={h} className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-[#0A84FF]/20 border border-[#0A84FF]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0A84FF]" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{h}</p>
                  <p className="text-white/40 text-xs mt-0.5">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <GlassCard className="p-8 space-y-5">
          {/* Name */}
          <div>
            <label className={labelCls}>Full Name</label>
            <input className={inputCls} placeholder="Your full name" value={fields.name} onChange={set("name")} />
            {errors.name && <p className={errCls}>{errors.name}</p>}
          </div>

          {/* Phone + OTP */}
          <div>
            <label className={labelCls}>Phone Number</label>
            <div className="flex gap-2">
              <input
                className={cn(inputCls, "flex-1")}
                placeholder="10-digit mobile number"
                value={fields.phone}
                onChange={set("phone")}
                maxLength={10}
                disabled={otpVerified}
              />
              {!otpVerified && (
                <button
                  onClick={sendOtp}
                  className="px-4 py-3 rounded-xl bg-[#0A84FF]/15 border border-[#0A84FF]/30 text-[#0A84FF] text-xs font-semibold whitespace-nowrap hover:bg-[#0A84FF]/25 transition-all"
                >
                  {otpSent ? "Resend" : "Send OTP"}
                </button>
              )}
            </div>
            {errors.phone && <p className={errCls}>{errors.phone}</p>}
          </div>

          {/* OTP input */}
          {otpSent && !otpVerified && (
            <div>
              <label className={labelCls}>Enter OTP</label>
              <div className="flex gap-2">
                <input
                  className={cn(inputCls, "flex-1 tracking-[0.25em] font-mono")}
                  placeholder="• • • • • •"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                />
                <button
                  onClick={verifyOtp}
                  className="px-4 py-3 rounded-xl bg-green-400/10 border border-green-400/20 text-green-400 text-xs font-semibold whitespace-nowrap hover:bg-green-400/20 transition-all"
                >
                  Verify
                </button>
              </div>
              {otpError && <p className={errCls}>{otpError}</p>}
            </div>
          )}

          {otpVerified && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-400/10 border border-green-400/20">
              <svg className="w-4 h-4 text-green-400" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
              </svg>
              <span className="text-green-400 text-xs font-medium">Phone number verified</span>
            </div>
          )}

          {errors.otp && <p className={errCls}>{errors.otp}</p>}

          {/* College */}
          <div>
            <label className={labelCls}>College Name</label>
            <input className={inputCls} placeholder="Your college / university" value={fields.college} onChange={set("college")} />
            {errors.college && <p className={errCls}>{errors.college}</p>}
          </div>

          {/* Dept + Year */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Department</label>
              <select className={cn(inputCls, "appearance-none cursor-pointer")} value={fields.department} onChange={set("department")}>
                <option value="" className="bg-[#1C1C1E]">Select</option>
                {DEPARTMENTS.map((d) => <option key={d} value={d} className="bg-[#1C1C1E]">{d}</option>)}
              </select>
              {errors.department && <p className={errCls}>{errors.department}</p>}
            </div>
            <div>
              <label className={labelCls}>Year</label>
              <select className={cn(inputCls, "appearance-none cursor-pointer")} value={fields.year} onChange={set("year")}>
                <option value="" className="bg-[#1C1C1E]">Select</option>
                {["1st","2nd","3rd","4th"].map((y) => <option key={y} value={y} className="bg-[#1C1C1E]">{y} Year</option>)}
              </select>
              {errors.year && <p className={errCls}>{errors.year}</p>}
            </div>
          </div>

          {/* Project type */}
          <div>
            <label className={labelCls}>Project Type</label>
            <div className="grid grid-cols-3 gap-2">
              {TIERS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => onTierChange(t.id)}
                  className={cn(
                    "py-2.5 rounded-xl text-xs font-semibold border transition-all duration-200",
                    selectedTier === t.id
                      ? "bg-[#0A84FF] text-white border-[#0A84FF] shadow-[0_4px_16px_rgba(10,132,255,0.25)]"
                      : "bg-white/[0.04] text-white/50 border-white/[0.08] hover:border-white/20"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
            {errors.tier && <p className={errCls}>{errors.tier}</p>}
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="w-full py-4 rounded-xl bg-[#0A84FF] hover:bg-[#0A84FF]/90 text-white font-semibold text-sm transition-all duration-200 hover:scale-[1.01] active:scale-[0.98] shadow-[0_8px_32px_rgba(10,132,255,0.25)] disabled:opacity-60 flex items-center justify-center gap-2.5"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
            {submitting ? "Connecting…" : "Connect on WhatsApp"}
          </button>

          <p className="text-center text-white/20 text-[10px]">
            Your data stays private. We'll only use it to help with your project.
          </p>
        </GlassCard>
      </div>
    </section>
  );
};

// ─── Footer ──────────────────────────────────────────────────────────────────
const Footer = () => (
  <footer className="border-t border-white/[0.05] px-6 md:px-16 lg:px-24 py-10">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-md bg-[#0A84FF] flex items-center justify-center">
          <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        <span className="text-white/60 text-sm font-medium">Ponraj · AI/ML Projects</span>
      </div>
      <p className="text-white/20 text-xs">Built for final-year students — India</p>
    </div>
  </footer>
);

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  const formRef = useRef(null);
  const [selectedTier, setSelectedTier] = useState("");

  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="min-h-screen bg-[#000000] text-white" style={{ fontFamily: "'Poppins', 'Inter', sans-serif" }}>
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-16 lg:px-24 py-4 flex items-center justify-between backdrop-blur-[20px] bg-black/60 border-b border-white/[0.05]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#0A84FF] flex items-center justify-center">
            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-white font-semibold text-sm">ML Projects</span>
        </div>
        <button
          onClick={scrollToForm}
          className="hidden md:flex items-center gap-2 bg-[#0A84FF] hover:bg-[#0A84FF]/90 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 hover:scale-[1.02]"
        >
          Get Started
        </button>
      </nav>

      {/* Sections */}
      <Hero onCTA={scrollToForm} />
      <Tiers selected={selectedTier} onSelect={setSelectedTier} formRef={formRef} />
      <Demos />
      <Form formRef={formRef} selectedTier={selectedTier} onTierChange={setSelectedTier} />
      <Footer />

      {/* Sticky mobile CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-4 bg-black/80 backdrop-blur-[20px] border-t border-white/[0.06]">
        <button
          onClick={scrollToForm}
          className="w-full py-4 rounded-xl bg-[#0A84FF] text-white font-semibold text-sm shadow-[0_8px_32px_rgba(10,132,255,0.3)] flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
          Get Your Project Now
        </button>
      </div>
    </div>
  );
}