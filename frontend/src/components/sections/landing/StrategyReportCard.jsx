/**
 * StrategyReportCard
 * -------------------------------------------------
 * Standalone component — drop into any React +
 * Tailwind project. No external dependencies needed.
 *
 * Usage:
 * import StrategyReportCard from "./StrategyReportCard";
 * <StrategyReportCard />
 */

// ─── Internal helpers ────────────────────────────────────────────────────────

const CheckIcon = ({ color = "#16A34A", size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
    <circle cx="7" cy="7" r="7" fill={color} />
    <path
      d="M4 7l2 2 4-4"
      stroke="#fff"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MiniBarChart = ({ values = [55, 38, 65, 80, 50], color = "#2563EB" }) => (
  <svg width="100%" height="36" viewBox="0 0 100 36" preserveAspectRatio="none">
    {values.map((v, i) => (
      <rect
        key={i}
        x={i * 20}
        y={36 - v * 0.44}
        width="14"
        height={v * 0.44}
        rx="3"
        fill={color}
        opacity={0.65 + i * 0.07}
      />
    ))}
  </svg>
);

const ProgressBar = ({ value, color = "#2563EB", trackColor = "#DBEAFE" }) => (
  <div
    className="w-full h-[7px] rounded-full overflow-hidden"
    style={{ background: trackColor }}
  >
    <div
      className="h-full rounded-full transition-all duration-600 ease-in-out"
      style={{
        width: `${Math.min(100, Math.max(0, value))}%`,
        background: color,
      }}
    />
  </div>
);

// ─── Default data ─────────────────────────────────────────────────────────────

const DEFAULT_BULLETS = [
  "Strategic, step-by-step solutions designed specifically for your current resources.",
  "Clear roadmap to accelerate revenue and minimize risks.",
];

const DEFAULT_BAR_VALUES = [55, 38, 65, 80, 50];

const DEFAULT_BAR_LABELS = [
  "High\n360/100",
  "Medium\n320/100",
  "High\n395/100",
  "High\n500/100",
  "Medium\n300/100",
];

const DEFAULT_DRIVERS = [
  { label: "Growth", pct: 72 },
  { label: "Clients", pct: 55 },
  { label: "Profit", pct: 40 },
];

const DEFAULT_OPPORTUNITIES = [
  {
    icon: "▲",
    color: "#2563EB",
    bg: "#EFF6FF",
    title: "Your Top Opportunities",
    sub: "High-impact opportunities to drive growth and results.",
  },
  {
    icon: "▼",
    color: "#EF4444",
    bg: "#FEF2F2",
    title: "Key Obstacles Slowing Progress",
    sub: "Address these challenges to unlock momentum.",
  },
];

const DEFAULT_PREP_STEPS = [
  "Your Preparation Steps",
  "Your Top Opportunities",
  "Score To Destination",
  "Your Top Opportunities",
  "Key Obstacles Slowing Progress",
];

const DEFAULT_SCORE_ROWS = [
  {
    label: "Cash flow and revenue restraints",
    value: "48/100",
    color: "#2563EB",
    bg: "#DBEAFE",
  },
  {
    label: "Talent and hiring challenges",
    value: "Medium",
    color: "#D97706",
    bg: "#FEF3C7",
  },
  {
    label: "Technology and tools gaps",
    value: "Low",
    color: "#16A34A",
    bg: "#DCFCE7",
  },
  {
    label: "Process and efficiency issues",
    value: "Low",
    color: "#16A34A",
    bg: "#DCFCE7",
  },
];

const DEFAULT_CHECK_ITEMS = [
  {
    text: "Focus on high-impact opportunities",
    sub: "Prioritize actions that deliver the greatest value.",
  },
  {
    text: "Remove obstacles and build momentum",
    sub: "Resolve challenges and create lasting progress.",
  },
];

const SCORE_LEGEND = [
  { label: "Low", color: "#9CA3AF" },
  { label: "Medium", color: "#F97316" },
  { label: "High", color: "#2563EB" },
];

const SCORE_COLOR_BARS = ["#2563EB", "#16A34A", "#F97316", "#2563EB", "#D1D5DB"];

const DRIVER_COLORS = ["#EFF6FF", "#2563EB", "#EFF6FF"];
const DRIVER_TEXT = ["#2563EB", "#fff", "#2563EB"];

// ─── Main component ───────────────────────────────────────────────────────────

export default function StrategyReportCard({
  title = "Professional Strategy Report",
  subtitle = "Strategically Customized for Your Business",
  description = "Clear Priorities and Steps",
  bullets = DEFAULT_BULLETS,
  barValues = DEFAULT_BAR_VALUES,
  barLabels = DEFAULT_BAR_LABELS,
  drivers = DEFAULT_DRIVERS,
  opportunities = DEFAULT_OPPORTUNITIES,
  prepSteps = DEFAULT_PREP_STEPS,
  scoreRows = DEFAULT_SCORE_ROWS,
  checkItems = DEFAULT_CHECK_ITEMS,
  className = "",
  style = {},
}) {
  return (
    <div
      className={`mt-24 md:mt-0 bg-white rounded-[24px] border border-[#D6E4FF] shadow-[0_30px_80px_rgba(37,99,235,0.12),0_4px_20px_rgba(0,0,0,0.04)] overflow-hidden font-['DM_Sans',sans-serif] w-full max-w-[500px] ${className}`}
      style={style}
    >
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="pt-[18px] px-[22px] pb-[14px] border-b border-[#EFF6FF]">
        <div className="flex justify-between items-center mb-[6px]">
          <span className="text-[15px] font-bold text-[#111827] font-['Poppins',sans-serif]">
            {title}
          </span>

          {/* Icon group */}
          <div className="flex gap-[6px]">
            {["👤", "📊", "✉️"].map((ic, i) => (
              <div
                key={i}
                className="w-6 h-6 rounded-full bg-[#EFF6FF] flex items-center justify-center text-[11px]"
              >
                {ic}
              </div>
            ))}
          </div>
        </div>

        <div className="text-[9px] text-[#2563EB] font-['DM_Sans',sans-serif] mb-[2px]">
          {subtitle}
        </div>
        <div className="text-[9.5px] font-bold text-[#374151] font-['Poppins',sans-serif]">
          {description}
        </div>
      </div>

      {/* ── Body ───────────────────────────────────────────────────────────── */}
      <div className="pt-[14px] px-[22px] pb-[18px] grid grid-cols-2 gap-x-[18px]">

        {/* ── LEFT COLUMN ─────────────────────────────────────────────────── */}
        <div>
          {/* Bullet points */}
          {bullets.map((text, i) => (
            <div key={i} className="flex gap-[6px] items-start mb-[5px]">
              <div className="w-[8px] h-[8px] rounded-full bg-[#2563EB] mt-[3px] shrink-0" />
              <p className="text-[7.5px] text-[#374151] leading-[1.55] m-0">
                {text}
              </p>
            </div>
          ))}

          {/* Prioritized Impact Overview */}
          <div className="mt-[12px]">
            <div className="text-[9px] font-bold text-[#111827] font-['Poppins',sans-serif] mb-[7px]">
              Prioritized Impact Overview
            </div>

            <MiniBarChart values={barValues} />

            <div className="flex justify-center -ml-2 mt-[4px]">
              {barLabels.map((l, i) => (
                <div
                  key={i}
                  className="text-center text-[6px] text-[#9CA3AF] leading-[1.4] whitespace-pre-line flex-1"
                >
                  {l}
                </div>
              ))}
            </div>
          </div>

          {/* Drivers */}
          <div className="mt-[12px]">
            <div className="text-[9px] font-bold text-[#111827] font-['Poppins',sans-serif] mb-[8px]">
              Way Your Drivers and Steps
            </div>

            {drivers.map((d, i) => (
              <div key={i} className="flex items-center gap-[7px] mb-[6px]">
                <div
                  className="text-[7px] font-semibold font-['Poppins',sans-serif] rounded-[4px] py-[2px] px-[7px] min-w-[40px] text-center shrink-0"
                  style={{
                    background: DRIVER_COLORS[i % DRIVER_COLORS.length],
                    color: DRIVER_TEXT[i % DRIVER_TEXT.length],
                  }}
                >
                  {d.label}
                </div>
                <div className="flex-1">
                  <ProgressBar value={d.pct} />
                </div>
              </div>
            ))}

            {/* Legend note */}
            <div className="flex gap-[4px] items-center mt-[4px]">
              <div className="w-[10px] h-[10px] bg-[#DBEAFE] rounded-[2px] shrink-0" />
              <span className="text-[7px] text-[#6B7280]">
                Focus areas with the greatest potential for improvement.
              </span>
            </div>
          </div>

          {/* Opportunities */}
          <div className="mt-[12px]">
            {opportunities.map((o, i) => (
              <div key={i} className="flex gap-[7px] items-start mb-[6px]">
                <div
                  className="w-[20px] h-[20px] rounded-full flex items-center justify-center text-[10px] shrink-0"
                  style={{ background: o.bg, color: o.color }}
                >
                  {o.icon}
                </div>
                <div>
                  <div className="text-[8px] font-bold text-[#111827] font-['Poppins',sans-serif]">
                    {o.title}
                  </div>
                  <div className="text-[7px] text-[#6B7280] mt-[1px] leading-[1.4]">
                    {o.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT COLUMN ────────────────────────────────────────────────── */}
        <div>
          {/* Prep Steps checklist */}
          <div className="mb-[12px]">
            {prepSteps.map((item, i) => (
              <div key={i} className="flex items-center gap-[7px] mb-[6px]">
                <div
                  className="w-[9px] h-[9px] rounded-[2px] shrink-0"
                  style={{ background: i === 0 ? "#2563EB" : "#D6E4FF" }}
                />
                <span
                  className={`text-[8px] ${i === 0
                      ? "text-[#111827] font-semibold"
                      : "text-[#374151] font-normal"
                    }`}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Score Toward Destination */}
          <div className="mb-[12px]">
            <div className="text-[9px] font-bold text-[#111827] font-['Poppins',sans-serif] mb-[7px]">
              Score Toward Destination
            </div>

            {/* Color bar row */}
            <div className="flex items-center gap-[5px] mb-[6px]">
              <span className="text-[7.5px] text-[#6B7280] flex-1">
                Destination Score
              </span>
              <div className="flex gap-[3px]">
                {SCORE_COLOR_BARS.map((c, i) => (
                  <div
                    key={i}
                    className="w-[16px] h-[7px] rounded-[2px]"
                    style={{ background: c }}
                  />
                ))}
              </div>
            </div>

            {/* Score rows */}
            {scoreRows.map((r, i) => (
              <div key={i} className="flex items-center gap-[6px] mb-[5px]">
                <span className="text-[7px] text-[#6B7280] flex-1 leading-[1.4]">
                  {r.label}
                </span>
                <span
                  className="text-[7px] font-semibold rounded-[4px] py-[1px] px-[6px] whitespace-nowrap"
                  style={{ color: r.color, background: r.bg }}
                >
                  {r.value}
                </span>
              </div>
            ))}

            {/* Legend */}
            <div className="flex gap-[10px] mt-[7px] items-center">
              {SCORE_LEGEND.map((l, i) => (
                <div key={i} className="flex items-center gap-[4px]">
                  <div
                    className="w-[7px] h-[7px] rounded-full"
                    style={{ background: l.color }}
                  />
                  <span className="text-[7px] text-[#9CA3AF]">{l.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Check items */}
          <div>
            {checkItems.map((c, i) => (
              <div
                key={i}
                className="flex gap-[7px] items-start mb-[7px] bg-[#F9FAFB] rounded-[9px] py-[7px] px-[9px]"
              >
                <div className="mt-[1px] shrink-0">
                  <CheckIcon color="#16A34A" size={13} />
                </div>
                <div>
                  <div className="text-[8px] font-semibold text-[#111827] font-['Poppins',sans-serif] leading-[1.35]">
                    {c.text}
                  </div>
                  <div className="text-[7px] text-[#6B7280] mt-[2px] leading-[1.45]">
                    {c.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}