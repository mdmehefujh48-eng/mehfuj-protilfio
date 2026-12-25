import type { Project } from "@/lib/data";

interface ProjectMockupProps {
  type: Project["mockupType"];
  compact?: boolean;
}

export function ProjectMockup({ type, compact = false }: ProjectMockupProps) {
  const heightClass = compact ? "h-52 sm:h-56" : "h-64 sm:h-80 md:h-96";

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden rounded-2xl border border-white/85 bg-gradient-to-br from-white/90 via-slate-50/80 to-blue-50/70 p-3 sm:p-4`}
    >
      {/* Ambient soft glow inside preview */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sky-200/45 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-indigo-200/40 blur-2xl"
      />

      {/* Browser top bar */}
      <div className="relative flex items-center justify-between rounded-t-xl border border-white/90 bg-white/80 px-3 py-2 backdrop-blur-md">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300/90" />
        </div>
        <div className="hidden h-4 w-32 rounded-full bg-slate-100 sm:block" />
        <div className="h-2 w-8 rounded-full bg-slate-200/80" />
      </div>

      {/* Inner screen */}
      <div className="relative h-[calc(100%-2.1rem)] overflow-hidden rounded-b-xl border-x border-b border-white/85 bg-white/65 p-3 backdrop-blur-sm sm:p-4">
        {type === "analytics" && <AnalyticsPreview compact={compact} />}
        {type === "commerce" && <CommercePreview compact={compact} />}
        {type === "workspace" && <WorkspacePreview compact={compact} />}
        {type === "fintech" && <FintechPreview compact={compact} />}
        {type === "booking" && <BookingPreview compact={compact} />}
        {type === "cms" && <DesignSystemPreview compact={compact} />}
      </div>
    </div>
  );
}

function AnalyticsPreview({ compact }: { compact: boolean }) {
  const bars = [38, 54, 48, 72, 64, 88, 76, 94];
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "MRR", val: "$48.2k", delta: "+18%" },
          { label: "Active", val: "12.4k", delta: "+9%" },
          { label: "Uptime", val: "99.9%", delta: "Live" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-slate-200/70 bg-white/90 p-2 sm:p-2.5"
          >
            <div className="flex items-center justify-between text-[10px] text-slate-500">
              <span>{kpi.label}</span>
              <span className="font-semibold text-emerald-600">{kpi.delta}</span>
            </div>
            <div className="mt-1 font-display text-xs font-bold text-slate-900 sm:text-sm">
              {kpi.val}
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col justify-end rounded-xl border border-slate-200/70 bg-white/85 p-3">
        {!compact && (
          <div className="mb-3 flex items-center justify-between">
            <div className="h-2.5 w-28 rounded-full bg-slate-200" />
            <div className="h-5 w-16 rounded-full bg-blue-50" />
          </div>
        )}
        <div className="flex h-full max-h-36 items-end gap-1.5 sm:gap-2.5">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-lg bg-gradient-to-t from-blue-600/85 to-sky-300/90 transition-all"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function CommercePreview({ compact }: { compact: boolean }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="h-3 w-24 rounded-full bg-slate-200/90" />
        <div className="flex items-center gap-1.5">
          <div className="h-5 w-14 rounded-full bg-slate-100" />
          <div className="h-5 w-5 rounded-full bg-blue-600/90" />
        </div>
      </div>
      <div className={`grid flex-1 grid-cols-3 gap-2.5 ${compact ? "" : "sm:gap-3.5"}`}>
        {[
          { tag: "New", price: "$128", bg: "from-sky-100 to-blue-50" },
          { tag: "Best", price: "$84", bg: "from-indigo-100 to-slate-50" },
          { tag: "Sale", price: "$156", bg: "from-emerald-100 to-teal-50" },
        ].map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col rounded-xl border border-slate-200/70 bg-white/90 p-2"
          >
            <div
              className={`relative flex-1 rounded-lg bg-gradient-to-br ${item.bg} p-2`}
            >
              <span className="inline-block rounded-full bg-white/90 px-1.5 py-0.5 text-[9px] font-semibold text-slate-700">
                {item.tag}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <div className="h-2 w-10 rounded-full bg-slate-200" />
              <span className="font-mono text-[10px] font-semibold text-slate-800">
                {item.price}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WorkspacePreview({ compact }: { compact: boolean }) {
  const columns = [
    { title: "To Do", count: 3, color: "bg-slate-400" },
    { title: "In Progress", count: 2, color: "bg-blue-500" },
    { title: "Done", count: 4, color: "bg-emerald-500" },
  ];
  return (
    <div className="grid h-full grid-cols-3 gap-2.5">
      {columns.map((col, idx) => (
        <div
          key={col.title}
          className="flex flex-col gap-2 rounded-xl border border-slate-200/70 bg-slate-50/75 p-2"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${col.color}`} />
              <span className="truncate text-[10px] font-semibold text-slate-700">
                {col.title}
              </span>
            </div>
            <span className="text-[10px] font-medium text-slate-400">
              {col.count}
            </span>
          </div>
          {[0, 1].map((card) => (
            <div
              key={card}
              className="rounded-lg border border-white bg-white/95 p-2 shadow-sm"
            >
              <div className="h-2 w-4/5 rounded-full bg-slate-200" />
              <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-slate-100" />
              <div className="mt-2 flex items-center justify-between">
                <div
                  className={`h-3 w-8 rounded-full ${
                    idx === 1 ? "bg-blue-100" : idx === 2 ? "bg-emerald-100" : "bg-slate-100"
                  }`}
                />
                <div className="h-4 w-4 rounded-full bg-gradient-to-br from-blue-400 to-sky-300" />
              </div>
            </div>
          ))}
          {!compact && idx !== 1 && (
            <div className="rounded-lg border border-white bg-white/90 p-2 shadow-sm">
              <div className="h-2 w-2/3 rounded-full bg-slate-200" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function FintechPreview({ compact }: { compact: boolean }) {
  return (
    <div className="grid h-full grid-cols-5 gap-2.5">
      <div className="col-span-3 flex flex-col justify-between rounded-xl bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-400 p-3 text-white shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium text-white/80">
            Total Balance
          </span>
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-semibold">
            +12.4%
          </span>
        </div>
        <div>
          <div className={`font-display font-bold ${compact ? "text-lg" : "text-2xl"}`}>
            $24,680.00
          </div>
          <div className="mt-1 flex gap-1.5">
            <div className="h-1.5 w-10 rounded-full bg-white/50" />
            <div className="h-1.5 w-6 rounded-full bg-white/30" />
          </div>
        </div>
      </div>
      <div className="col-span-2 flex flex-col gap-2">
        {[
          { name: "Cloud", amt: "-$42", pos: false },
          { name: "Client", amt: "+$2.4k", pos: true },
          { name: "Tools", amt: "-$19", pos: false },
        ].map((tx) => (
          <div
            key={tx.name}
            className="flex flex-1 items-center justify-between rounded-xl border border-slate-200/70 bg-white/90 px-2.5 py-2"
          >
            <span className="text-[10px] font-semibold text-slate-700">
              {tx.name}
            </span>
            <span
              className={`font-mono text-[10px] font-semibold ${
                tx.pos ? "text-emerald-600" : "text-slate-600"
              }`}
            >
              {tx.amt}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BookingPreview({ compact }: { compact: boolean }) {
  const days = Array.from({ length: 14 }, (_, i) => i + 10);
  return (
    <div className="grid h-full grid-cols-5 gap-2.5">
      <div className="col-span-3 flex flex-col justify-between rounded-xl border border-slate-200/70 bg-white/90 p-2.5">
        <div className="flex items-center justify-between text-[10px] font-semibold text-slate-700">
          <span>Select Dates</span>
          <span className="text-blue-600">Dec 2026</span>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {days.map((d) => {
            const active = d >= 14 && d <= 18;
            return (
              <div
                key={d}
                className={`flex aspect-square items-center justify-center rounded-md text-[10px] font-medium ${
                  active
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100/80 text-slate-600"
                }`}
              >
                {d}
              </div>
            );
          })}
        </div>
      </div>
      <div className="col-span-2 flex flex-col justify-between rounded-xl border border-slate-200/70 bg-white/90 p-2.5">
        <div
          className={`${compact ? "h-16" : "h-24"} rounded-lg bg-gradient-to-br from-violet-100 via-sky-100 to-blue-50`}
        />
        <div className="space-y-1">
          <div className="h-2 w-4/5 rounded-full bg-slate-200" />
          <div className="flex items-center justify-between pt-1">
            <span className="font-mono text-[10px] font-bold text-slate-900">
              $180/nt
            </span>
            <span className="rounded-md bg-blue-600 px-2 py-0.5 text-[9px] font-semibold text-white">
              Book
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DesignSystemPreview({ compact }: { compact: boolean }) {
  return (
    <div className="flex h-full flex-col justify-between gap-2.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="rounded-full bg-blue-600 px-2.5 py-1 text-[10px] font-semibold text-white">
          Primary
        </span>
        <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-700">
          Glass Pill
        </span>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
          Success
        </span>
        <span className="rounded-full bg-sky-50 px-2.5 py-1 text-[10px] font-semibold text-sky-700">
          Info
        </span>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-2.5">
        <div className="flex flex-col justify-center gap-2 rounded-xl border border-slate-200/70 bg-white/90 p-2.5">
          <div className="h-2 w-16 rounded-full bg-slate-300" />
          <div className="h-6 rounded-lg border border-blue-200 bg-blue-50/40" />
          {!compact && <div className="h-6 rounded-lg border border-slate-200 bg-slate-50" />}
        </div>
        <div className="flex flex-col justify-center gap-2 rounded-xl border border-slate-200/70 bg-white/90 p-2.5">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400" />
            <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-400" />
            <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-400" />
          </div>
          <div className="h-2 w-4/5 rounded-full bg-slate-200" />
          <div className="h-2 w-3/5 rounded-full bg-slate-100" />
        </div>
      </div>
    </div>
  );
}
