"use client";
import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Features", "How it Works", "Pricing", "FAQ"];

const FEATURES = [
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
    title: "Write & Submit Ads",
    desc: "Compose your sponsored message (up to 160 chars), set your TON budget and CPM, and submit directly via Telegram's API — no manual platform login required.",
  },
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
      </svg>
    ),
    title: "Channel Targeting",
    desc: "Browse and select from thousands of public Telegram channels by topic. Target crypto, tech, lifestyle, finance — without touching personal user data.",
  },
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    ),
    title: "Live Analytics",
    desc: "Track impressions, join-rates, and CPM spend in real time. View per-ad performance graphs broken down by minute or by day.",
  },
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
    title: "Multi-Account Management",
    desc: "Run personal accounts and org accounts side by side. All admins of your Telegram channel can collaborate on the same campaign dashboard.",
  },
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Duplicate & Iterate",
    desc: "Clone any ad to test new targeting with the same creative. A/B test CPM bids without rebuilding from scratch.",
  },
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: "Instant Status Updates",
    desc: "Know the moment your ad moves from Review → Active or gets flagged as Declined — with a clear reason and a fix path. No more guessing.",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Connect your Telegram account",
    desc: "Log in with your phone number. We authenticate you directly via Telegram — no separate credentials.",
  },
  {
    num: "02",
    title: "Write your sponsored message",
    desc: "Up to 160 characters. Add a title, body text, and a t.me link. See a live preview before you submit.",
  },
  {
    num: "03",
    title: "Pick channels & set CPM",
    desc: "Choose target channels by topic or link. Set your cost-per-mille bid (min 0.1 TON) and total budget.",
  },
  {
    num: "04",
    title: "Go live & track results",
    desc: "Your ad enters Telegram's review queue. Once approved, track views and join-rates from your dashboard.",
  },
];

const PLANS = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    desc: "For individuals testing the platform",
    features: [
      "Up to 3 active ads",
      "Basic analytics (7-day)",
      "Personal account only",
      "Email support",
    ],
    cta: "Get started free",
    highlight: false,
  },
  {
    name: "Growth",
    price: "$49",
    period: "/ month",
    desc: "For teams running real campaigns",
    features: [
      "Unlimited active ads",
      "Full analytics + CSV export",
      "Multi-org management",
      "Duplicate & A/B test",
      "Priority support",
    ],
    cta: "Start free trial",
    highlight: true,
  },
  {
    name: "Agency",
    price: "Custom",
    period: "",
    desc: "For agencies managing client accounts",
    features: [
      "Everything in Growth",
      "White-label dashboard",
      "API access",
      "Dedicated account manager",
      "Custom SLA",
    ],
    cta: "Talk to us",
    highlight: false,
  },
];

const FAQS = [
  {
    q: "Do I need a minimum budget?",
    a: "Telegram requires a minimum CPM of 0.1 TON (~$0.34). Practical campaigns typically start around $2,000 total budget to get meaningful reach.",
  },
  {
    q: "Can I link to external websites?",
    a: "No — Telegram only allows links to Telegram channels or bots (t.me/link or @handle). Our ad builder enforces this rule before submission.",
  },
  {
    q: "How long does ad review take?",
    a: "Telegram's team typically reviews ads within 24–48 hours. You'll get notified the moment your status changes.",
  },
  {
    q: "What currencies are accepted?",
    a: "Telegram's ad platform runs on Toncoin (TON). Our dashboard handles the conversion — you can top up in TON directly.",
  },
  {
    q: "Can I target specific channels?",
    a: "Yes. You can enter specific channel links (like t.me/yourchannel) or let Telegram distribute your ad across channels matching your selected topics.",
  },
];

function useIntersection(ref, threshold = 0.15) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return visible;
}

function FadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const visible = useIntersection(ref);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(18px)",
        transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function AdPreview() {
  const [title, setTitle] = useState("Grow your crypto channel");
  const [text, setText] = useState(
    "Join 50k+ traders getting daily signals. No noise. Just alpha.",
  );
  const [link, setLink] = useState("t.me/yourchannel");
  const charLeft = 160 - text.length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <label
          style={{
            fontSize: 12,
            color: "var(--color-text-secondary)",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Ad title
        </label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 8,
            padding: "8px 12px",
            color: "var(--color-text-primary)",
            fontSize: 14,
            outline: "none",
            width: "100%",
            boxSizing: "border-box",
          }}
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <label
          style={{
            fontSize: 12,
            color: "var(--color-text-secondary)",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Message text
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 160))}
          rows={3}
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 8,
            padding: "8px 12px",
            color: "var(--color-text-primary)",
            fontSize: 14,
            outline: "none",
            width: "100%",
            boxSizing: "border-box",
            resize: "none",
            fontFamily: "inherit",
          }}
        />
        <span
          style={{
            fontSize: 12,
            color: charLeft < 20 ? "#f59e0b" : "var(--color-text-secondary)",
            textAlign: "right",
          }}
        >
          {charLeft} chars left
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <label
          style={{
            fontSize: 12,
            color: "var(--color-text-secondary)",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Telegram link
        </label>
        <input
          value={link}
          onChange={(e) => setLink(e.target.value)}
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 8,
            padding: "8px 12px",
            color: "var(--color-text-primary)",
            fontSize: 14,
            outline: "none",
            width: "100%",
            boxSizing: "border-box",
          }}
        />
      </div>
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          paddingTop: "1rem",
          marginTop: "0.25rem",
        }}
      >
        <p
          style={{
            fontSize: 11,
            color: "var(--color-text-secondary)",
            marginBottom: "0.75rem",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Live preview
        </p>
        <div
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 10,
            padding: "12px 14px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginBottom: 6,
            }}
          >
            <span
              style={{
                background: "#2481cc",
                color: "#fff",
                fontSize: 10,
                padding: "2px 7px",
                borderRadius: 4,
                fontWeight: 600,
                letterSpacing: "0.04em",
              }}
            >
              AD
            </span>
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "var(--color-text-primary)",
              }}
            >
              {title || "Your ad title"}
            </span>
          </div>
          <p
            style={{
              fontSize: 13,
              color: "var(--color-text-secondary)",
              margin: "0 0 8px",
              lineHeight: 1.5,
            }}
          >
            {text || "Your message text..."}
          </p>
          <div
            style={{
              background: "#2481cc22",
              border: "1px solid #2481cc55",
              borderRadius: 6,
              padding: "6px 12px",
              display: "inline-block",
            }}
          >
            <span style={{ fontSize: 12, color: "#60aeff" }}>
              {link || "t.me/link"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TelegramAdsDashboard() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#080c14",
        color: "#e8eaf0",
        fontFamily: "'DM Sans', 'Inter', sans-serif",
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: #2481cc44; }
        body { background: #080c14; }
        a { text-decoration: none; color: inherit; }
        .nav-link { font-size: 14px; color: #94a3b8; transition: color 0.2s; cursor: pointer; }
        .nav-link:hover { color: #e8eaf0; }
        .btn-primary { background: #2481cc; color: #fff; border: none; border-radius: 8px; padding: 11px 22px; font-size: 14px; font-weight: 500; cursor: pointer; font-family: inherit; transition: background 0.2s, transform 0.15s; }
        .btn-primary:hover { background: #1a6bb5; }
        .btn-primary:active { transform: scale(0.98); }
        .btn-ghost { background: transparent; color: #94a3b8; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 10px 20px; font-size: 14px; font-weight: 500; cursor: pointer; font-family: inherit; transition: border-color 0.2s, color 0.2s; }
        .btn-ghost:hover { border-color: rgba(255,255,255,0.25); color: #e8eaf0; }
        .feature-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 28px; transition: border-color 0.25s, background 0.25s; }
        .feature-card:hover { border-color: rgba(36,129,204,0.3); background: rgba(36,129,204,0.04); }
        .step-line { position: absolute; left: 19px; top: 48px; bottom: -32px; width: 1px; background: linear-gradient(to bottom, rgba(36,129,204,0.3), transparent); }
        .faq-item { border-bottom: 1px solid rgba(255,255,255,0.07); }
        .faq-btn { width: 100%; text-align: left; background: none; border: none; color: #e8eaf0; font-family: inherit; font-size: 15px; font-weight: 500; padding: 20px 0; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
        .faq-icon { flex-shrink: 0; width: 20px; height: 20px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.15); display: flex; align-items: center; justify-content: center; transition: transform 0.2s, border-color 0.2s; }
        .plan-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 32px; display: flex; flex-direction: column; gap: 20px; transition: border-color 0.25s; }
        .plan-card:hover { border-color: rgba(255,255,255,0.15); }
        .plan-card.highlight { background: rgba(36,129,204,0.08); border-color: rgba(36,129,204,0.4); }
        .plan-feature { display: flex; align-items: center; gap: 10px; font-size: 14px; color: #94a3b8; }
        @media (max-width: 768px) {
          .hero-title { font-size: clamp(36px, 9vw, 64px) !important; }
          .features-grid { grid-template-columns: 1fr !important; }
          .plans-grid { grid-template-columns: 1fr !important; }
          .steps-layout { flex-direction: column !important; }
          .nav-links-desktop { display: none !important; }
        }
      `}</style>

      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: "background 0.3s, border-color 0.3s",
          background: scrolled ? "rgba(8,12,20,0.9)" : "transparent",
          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.06)"
            : "1px solid transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <div
          style={{
            maxWidth: 1160,
            margin: "0 auto",
            padding: "0 24px",
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 32,
                height: 32,
                background: "#2481cc",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
              </svg>
            </div>
            <span
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: 17,
                color: "#e8eaf0",
                letterSpacing: "-0.01em",
              }}
            >
              AdGram
            </span>
          </div>

          <div
            className="nav-links-desktop"
            style={{ display: "flex", alignItems: "center", gap: 32 }}
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(/ /g, "-")}`}
                className="nav-link"
              >
                {l}
              </a>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              className="btn-ghost"
              style={{ padding: "8px 16px", fontSize: 13 }}
            >
              Log in
            </button>
            <button
              className="btn-primary"
              style={{ padding: "8px 16px", fontSize: 13 }}
            >
              Get started
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          paddingTop: 80,
        }}
      >
        {/* bg glow */}
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 700,
            height: 500,
            background:
              "radial-gradient(ellipse at center, rgba(36,129,204,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.025) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            pointerEvents: "none",
            opacity: 0.5,
          }}
        />

        <div
          style={{
            maxWidth: 1160,
            margin: "0 auto",
            padding: "80px 24px",
            width: "100%",
          }}
          className="flex flex-col md:flex-row gap-[60px] md:items-center"
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(36,129,204,0.1)",
                border: "1px solid rgba(36,129,204,0.25)",
                borderRadius: 100,
                padding: "5px 14px",
                marginBottom: 28,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  background: "#4ade80",
                  borderRadius: "50%",
                }}
              />
              <span
                style={{
                  fontSize: 12,
                  color: "#60aeff",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                }}
              >
                Telegram API powered
              </span>
            </div>

            <h1
              className="hero-title"
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(42px, 5.5vw, 68px)",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: "#f0f4ff",
                marginBottom: 24,
              }}
            >
              Run Telegram Ads
              <br />
              <span style={{ color: "#2481cc" }}>without the friction.</span>
            </h1>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.7,
                color: "#94a3b8",
                maxWidth: 440,
                marginBottom: 36,
              }}
            >
              AdGram is the smart middle layer between you and Telegram's ad
              platform. Submit sponsored messages, target public channels, and
              track results — all from one clean dashboard.
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <button
                className="btn-primary"
                style={{ padding: "13px 28px", fontSize: 15 }}
              >
                Start for free
              </button>
              <button
                className="btn-ghost"
                style={{
                  padding: "12px 24px",
                  fontSize: 15,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                See demo
              </button>
            </div>
            <p style={{ fontSize: 12, color: "#4a5568", marginTop: 16 }}>
              No credit card required · Min. budget 0.1 TON
            </p>
          </div>

          {/* Ad builder preview */}
          <div
            // className="hidden md:block"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.09)",
              borderRadius: 16,
              padding: 28,
              backdropFilter: "blur(4px)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 20,
                borderBottom: "1px solid rgba(255,255,255,0.07)",
                paddingBottom: 16,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#ff5f57",
                }}
              />
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#febc2e",
                }}
              />
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#28c840",
                }}
              />
              <span style={{ fontSize: 12, color: "#4a5568", marginLeft: 8 }}>
                Create new ad
              </span>
            </div>
            <AdPreview />
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(255,255,255,0.015)",
        }}
      >
        <div
          style={{
            maxWidth: 1160,
            margin: "0 auto",
            padding: "32px 24px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 24,
          }}
        >
          {[
            { val: "1B+", label: "Monthly active users on Telegram" },
            { val: "1T+", label: "Channel views per month" },
            { val: "0.1 TON", label: "Minimum CPM bid" },
            { val: "1,000+", label: "Subscriber min. to target a channel" },
          ].map((s) => (
            <div key={s.val} style={{ textAlign: "center" }}>
              <p
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#e8eaf0",
                  letterSpacing: "-0.02em",
                }}
              >
                {s.val}
              </p>
              <p
                style={{
                  fontSize: 13,
                  color: "#4a5568",
                  marginTop: 4,
                  lineHeight: 1.4,
                }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <section
        id="features"
        style={{ maxWidth: 1160, margin: "0 auto", padding: "100px 24px" }}
      >
        <FadeIn>
          <p
            style={{
              fontSize: 12,
              color: "#2481cc",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontWeight: 500,
              marginBottom: 12,
            }}
          >
            Features
          </p>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(28px, 4vw, 42px)",
              fontWeight: 700,
              color: "#f0f4ff",
              letterSpacing: "-0.02em",
              maxWidth: 500,
              lineHeight: 1.15,
              marginBottom: 16,
            }}
          >
            Everything you need to run Telegram campaigns.
          </h2>
          <p
            style={{
              fontSize: 15,
              color: "#64748b",
              maxWidth: 480,
              lineHeight: 1.7,
            }}
          >
            Built directly on top of Telegram's API. No scraping, no workarounds
            — just a cleaner interface for the same official platform.
          </p>
        </FadeIn>

        <div
          className="features-grid"
          style={{
            marginTop: 56,
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
          }}
        >
          {FEATURES.map((f, i) => (
            <FadeIn key={f.title} delay={i * 60}>
              <div className="feature-card">
                <div style={{ color: "#2481cc", marginBottom: 16 }}>
                  {f.icon}
                </div>
                <h3
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: "#e8eaf0",
                    marginBottom: 8,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {f.title}
                </h3>
                <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.65 }}>
                  {f.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        style={{
          background: "rgba(255,255,255,0.015)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{ maxWidth: 1160, margin: "0 auto", padding: "100px 24px" }}
        >
          <FadeIn>
            <p
              style={{
                fontSize: 12,
                color: "#2481cc",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                fontWeight: 500,
                marginBottom: 12,
              }}
            >
              How it works
            </p>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(28px, 4vw, 42px)",
                fontWeight: 700,
                color: "#f0f4ff",
                letterSpacing: "-0.02em",
                marginBottom: 56,
                lineHeight: 1.15,
              }}
            >
              From idea to live ad in minutes.
            </h2>
          </FadeIn>

          <div
            className="steps-layout"
            style={{ display: "flex", flexDirection: "column", gap: 0 }}
          >
            {STEPS.map((step, i) => (
              <FadeIn key={step.num} delay={i * 80}>
                <div
                  style={{
                    display: "flex",
                    gap: 32,
                    position: "relative",
                    paddingBottom: i < STEPS.length - 1 ? 40 : 0,
                  }}
                >
                  <div style={{ position: "relative", flexShrink: 0 }}>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        background: "rgba(36,129,204,0.12)",
                        border: "1px solid rgba(36,129,204,0.3)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Syne', sans-serif",
                          fontSize: 13,
                          fontWeight: 700,
                          color: "#2481cc",
                        }}
                      >
                        {step.num}
                      </span>
                    </div>
                    {i < STEPS.length - 1 && <div className="step-line" />}
                  </div>
                  <div style={{ paddingTop: 8, paddingBottom: 8 }}>
                    <h3
                      style={{
                        fontSize: 17,
                        fontWeight: 600,
                        color: "#e8eaf0",
                        marginBottom: 8,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {step.title}
                    </h3>
                    <p
                      style={{
                        fontSize: 14,
                        color: "#64748b",
                        lineHeight: 1.65,
                        maxWidth: 480,
                      }}
                    >
                      {step.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section
        id="pricing"
        style={{ maxWidth: 1160, margin: "0 auto", padding: "100px 24px" }}
      >
        <FadeIn>
          <p
            style={{
              fontSize: 12,
              color: "#2481cc",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontWeight: 500,
              marginBottom: 12,
            }}
          >
            Pricing
          </p>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(28px, 4vw, 42px)",
              fontWeight: 700,
              color: "#f0f4ff",
              letterSpacing: "-0.02em",
              marginBottom: 8,
              lineHeight: 1.15,
            }}
          >
            Simple, transparent pricing.
          </h2>
          <p style={{ fontSize: 15, color: "#64748b", marginBottom: 56 }}>
            Note: your Telegram ad spend (TON) is separate from our platform
            fee.
          </p>
        </FadeIn>

        <div
          className="plans-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
            alignItems: "start",
          }}
        >
          {PLANS.map((plan, i) => (
            <FadeIn key={plan.name} delay={i * 70}>
              <div className={`plan-card${plan.highlight ? " highlight" : ""}`}>
                {plan.highlight && (
                  <div
                    style={{
                      background: "#2481cc",
                      color: "#fff",
                      fontSize: 11,
                      fontWeight: 600,
                      padding: "3px 10px",
                      borderRadius: 100,
                      display: "inline-block",
                      letterSpacing: "0.06em",
                      marginBottom: -8,
                      textTransform: "uppercase",
                    }}
                  >
                    Most popular
                  </div>
                )}
                <div>
                  <p
                    style={{
                      fontSize: 13,
                      color: "#64748b",
                      fontWeight: 500,
                      marginBottom: 4,
                    }}
                  >
                    {plan.name}
                  </p>
                  <div
                    style={{ display: "flex", alignItems: "baseline", gap: 4 }}
                  >
                    <span
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        fontSize: 36,
                        fontWeight: 700,
                        color: "#f0f4ff",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {plan.price}
                    </span>
                    <span style={{ fontSize: 14, color: "#64748b" }}>
                      {plan.period}
                    </span>
                  </div>
                  <p style={{ fontSize: 13, color: "#4a5568", marginTop: 6 }}>
                    {plan.desc}
                  </p>
                </div>

                <div
                  style={{ display: "flex", flexDirection: "column", gap: 10 }}
                >
                  {plan.features.map((f) => (
                    <div key={f} className="plan-feature">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#2481cc"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {f}
                    </div>
                  ))}
                </div>

                <button
                  className={plan.highlight ? "btn-primary" : "btn-ghost"}
                  style={{ width: "100%", padding: "11px", fontSize: 14 }}
                >
                  {plan.cta}
                </button>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        style={{
          background: "rgba(255,255,255,0.015)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "100px 24px" }}>
          <FadeIn>
            <p
              style={{
                fontSize: 12,
                color: "#2481cc",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                fontWeight: 500,
                marginBottom: 12,
              }}
            >
              FAQ
            </p>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(28px, 4vw, 38px)",
                fontWeight: 700,
                color: "#f0f4ff",
                letterSpacing: "-0.02em",
                marginBottom: 48,
                lineHeight: 1.15,
              }}
            >
              Common questions.
            </h2>
          </FadeIn>

          <div>
            {FAQS.map((faq, i) => (
              <div key={faq.q} className="faq-item">
                <button
                  className="faq-btn"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span>{faq.q}</span>
                  <div
                    className="faq-icon"
                    style={{
                      transform: openFaq === i ? "rotate(45deg)" : "rotate(0)",
                      borderColor:
                        openFaq === i
                          ? "rgba(36,129,204,0.4)"
                          : "rgba(255,255,255,0.15)",
                    }}
                  >
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={openFaq === i ? "#2481cc" : "#94a3b8"}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </div>
                </button>
                <div
                  style={{
                    overflow: "hidden",
                    maxHeight: openFaq === i ? 200 : 0,
                    transition: "max-height 0.3s ease",
                    paddingBottom: openFaq === i ? 20 : 0,
                  }}
                >
                  <p
                    style={{ fontSize: 14, color: "#64748b", lineHeight: 1.7 }}
                  >
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{ maxWidth: 1160, margin: "0 auto", padding: "100px 24px" }}
      >
        <FadeIn>
          <div
            style={{
              background: "rgba(36,129,204,0.07)",
              border: "1px solid rgba(36,129,204,0.2)",
              borderRadius: 20,
              padding: "72px 48px",
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: 500,
                height: 300,
                background:
                  "radial-gradient(ellipse, rgba(36,129,204,0.15) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(28px, 4vw, 46px)",
                fontWeight: 800,
                color: "#f0f4ff",
                letterSpacing: "-0.025em",
                marginBottom: 16,
                position: "relative",
              }}
            >
              Ready to reach Telegram's billion users?
            </h2>
            <p
              style={{
                fontSize: 16,
                color: "#64748b",
                marginBottom: 32,
                maxWidth: 420,
                margin: "0 auto 32px",
                lineHeight: 1.6,
                position: "relative",
              }}
            >
              Start with a free account. No setup fees, no commitment.
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 12,
                flexWrap: "wrap",
                position: "relative",
              }}
            >
              <button
                className="btn-primary"
                style={{ padding: "13px 32px", fontSize: 15 }}
              >
                Create free account
              </button>
              <button
                className="btn-ghost"
                style={{ padding: "12px 24px", fontSize: 15 }}
              >
                Read the docs
              </button>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "40px 24px",
        }}
      >
        <div
          style={{
            maxWidth: 1160,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 28,
                height: 28,
                background: "#2481cc",
                borderRadius: 7,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
              </svg>
            </div>
            <span
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: 15,
                color: "#94a3b8",
              }}
            >
              AdGram
            </span>
          </div>
          <p style={{ fontSize: 13, color: "#2d3748" }}>
            © 2026 AdGram. Not affiliated with Telegram.
          </p>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy", "Terms", "Docs"].map((l) => (
              <a
                key={l}
                href="#"
                style={{
                  fontSize: 13,
                  color: "#4a5568",
                  transition: "color 0.2s",
                }}
                onMouseOver={(e) => (e.target.style.color = "#94a3b8")}
                onMouseOut={(e) => (e.target.style.color = "#4a5568")}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
