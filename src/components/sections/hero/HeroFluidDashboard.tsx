import { Sparkle, LayoutDashboard, Users, BarChart3, Folder, FileText, Settings, CircleHelp, ArrowUpRight } from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import LaptopScroll from "@/components/showcase/LaptopScroll";

type Button = { text: string; href: string };
type NavItem = { label: string; icon?: string };
type Stat = { label: string; value: string; delta?: string; points?: number[] };
type Bar = { label: string; value: number; target?: number };
type Row = { title: string; meta?: string; value?: string };
type BoardCard = { title: string; meta?: string; owner?: string; progress?: number };
type BoardColumn = { title: string; cards: BoardCard[] };
type Series = { label: string; points: number[] };

type Dashboard = {
  appName?: string;
  menuLabel?: string;
  navItems?: NavItem[];
  activeIndex?: number;
  generalLabel?: string;
  generalItems?: NavItem[];
  pageTitle?: string;
  greeting?: string;
  subline?: string;
  stats?: Stat[];
  chart?: { title: string; legend?: string[]; bars: Bar[] };
  table?: { title: string; columns?: string[]; rows: Row[] };
  promo?: { title: string; text?: string; progress?: number; button?: Button };
  columns?: BoardColumn[];
  trend?: { title: string; labels?: string[]; series: Series[] };
};

export type HeroFluidDashboardProps = {
  tag?: string;
  title?: string;
  mutedTitle?: string;
  typewriterWords?: string[];
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  variant?: "overview" | "board" | "chart";
  dashboard?: Dashboard;
  introDelay?: number;
  imageSrc?: string;
  videoSrc?: string;
  className?: string;
};

export default function HeroFluidDashboard({
  tag = "Next-Gen AI Agents",
  title = "Scale Your Marketing with Autonomous Agents",
  mutedTitle = "with Autonomous Agents",
  description = "Minion AI allows you to create, deploy, and manage intelligent AI agents that handle your marketing automation, freeing you to focus on growth.",
  primaryButton = { text: "Build Your Agent", href: "#contact" },
  secondaryButton = { text: "See How It Works", href: "#services" },
  dashboard,
  imageSrc,
  videoSrc,
  className = "",
}: HeroFluidDashboardProps) {
  const d = dashboard ?? {};
  const stats = d.stats ?? [
    { label: "Time Saved", value: "75%", delta: "+12%" },
    { label: "Leads Generated", value: "4,280", delta: "+3x" },
  ];
  const bars = d.chart?.bars ?? [
    { label: "Jan", value: 1200, target: 1500 },
    { label: "Feb", value: 2400, target: 2000 },
    { label: "Mar", value: 3800, target: 3000 },
    { label: "Apr", value: 4500, target: 4000 },
    { label: "May", value: 5200, target: 4500 },
    { label: "Jun", value: 6800, target: 5500 },
  ];
  const maxBar = Math.max(...bars.map((b) => b.value), 1);
  const rows = d.table?.rows ?? [
    { title: "Email Nurture Flow", meta: "Lead Conversion", value: "Active" },
    { title: "Ad Copy Generator", meta: "Paid Social", value: "Active" },
    { title: "SEO Content Engine", meta: "Organic Growth", value: "Running" },
  ];

  const renderIcon = (iconName?: string) => {
    switch (iconName) {
      case "overview": return <LayoutDashboard size={10} className="text-accent" />;
      case "users": return <Users size={10} />;
      case "chart": return <BarChart3 size={10} />;
      case "folder": return <Folder size={10} />;
      case "file": return <FileText size={10} />;
      case "settings": return <Settings size={9} />;
      case "help": return <CircleHelp size={9} />;
      default: return <LayoutDashboard size={10} />;
    }
  };

  const navItems = d.navItems && d.navItems.length > 0 ? d.navItems : [
    { label: "Overview", icon: "overview" },
    { label: "Agents", icon: "users" },
    { label: "Campaigns", icon: "chart" },
    { label: "Workflows", icon: "folder" },
    { label: "Analytics", icon: "file" },
  ];

  const generalItems = d.generalItems && d.generalItems.length > 0 ? d.generalItems : [
    { label: "Settings", icon: "settings" },
    { label: "Help Center", icon: "help" },
  ];

  return (
    <div id="hero" data-section="hero" className={className}>
      <LaptopScroll
        imageSrc={imageSrc || "https://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241199.jpg"}
        videoSrc={videoSrc}
        imageAlt="Minion AI Agent Dashboard"
        header={
          <div className="mx-auto max-w-[var(--container)] px-4">
            {tag && (
              <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-1.5 text-foreground/85 shadow-sm">
                <Sparkle aria-hidden="true" size={13} fill="currentColor" className="text-accent" />
                <p className="text-[length:var(--text-small)] font-medium leading-none">{tag}</p>
              </div>
            )}

            <MutedAccentTitle
              as="h1"
              text={title}
              muted={mutedTitle}
              className="mt-5 text-[length:calc(var(--text-display)*0.85)] max-w-[18ch] mx-auto text-balance font-heading font-medium leading-[1.08] tracking-[-0.04em]"
            />

            {description && (
              <p className="mt-5 max-w-[36rem] mx-auto text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground">
                {description}
              </p>
            )}

            {(primaryButton || secondaryButton) && (
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                {primaryButton && (
                  <a href={primaryButton.href} className="btn-primary shadow-md">
                    <span>{primaryButton.text}</span>
                  </a>
                )}
                {secondaryButton && (
                  <a href={secondaryButton.href} className="btn-secondary">
                    <span>{secondaryButton.text}</span>
                  </a>
                )}
              </div>
            )}
          </div>
        }
      >
        <div className="size-full bg-[#0b0c0d] text-foreground p-3 flex flex-col justify-between overflow-hidden select-none border border-border/50 text-[10px]">
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-border/60 pb-2">
            <div className="flex items-center gap-2">
              <div className="size-4 rounded bg-accent/20 border border-accent/40 flex items-center justify-center text-accent font-bold text-[9px]">
                M
              </div>
              <span className="font-medium text-xs tracking-tight">{d.appName || "Minion AI"}</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">Pro Agent Engine</span>
            </div>
            <div className="flex items-center gap-2 text-[9px] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>{d.subline || "Your autonomous marketing agents are running smoothly."}</span>
            </div>
          </div>

          {/* Main Dashboard Layout */}
          <div className="grid grid-cols-12 gap-2 flex-1 my-2 overflow-hidden">
            {/* Sidebar */}
            <div className="col-span-3 border-r border-border/40 pr-2 flex flex-col gap-1 text-[9px]">
              {navItems.map((item, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-1.5 px-1.5 py-1 rounded ${
                    i === (d.activeIndex ?? 0)
                      ? "bg-accent/15 text-foreground font-medium"
                      : "text-muted-foreground hover:bg-muted/50"
                  }`}
                >
                  {renderIcon(item.icon)}
                  <span className="truncate">{item.label}</span>
                </div>
              ))}

              <div className="mt-auto pt-1 border-t border-border/30 flex flex-col gap-0.5 text-muted-foreground">
                {generalItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-1.5 px-1.5 py-1">
                    {renderIcon(item.icon)}
                    <span className="truncate">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="col-span-9 flex flex-col gap-2 overflow-hidden">
              {/* Stats Row */}
              <div className="grid grid-cols-2 gap-2">
                {stats.slice(0, 2).map((st, i) => (
                  <div key={i} className="p-2 rounded border border-border/60 bg-card/60 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-muted-foreground text-[8px]">
                      <span>{st.label}</span>
                      {st.delta && <span className="text-emerald-400 font-medium">{st.delta}</span>}
                    </div>
                    <div className="text-sm font-semibold tracking-tight mt-1 text-foreground">{st.value}</div>
                  </div>
                ))}
              </div>

              {/* Chart & Table Row */}
              <div className="grid grid-cols-12 gap-2 flex-1 min-h-0">
                {/* Bar Chart */}
                <div className="col-span-7 p-2 rounded border border-border/60 bg-card/60 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[8px] text-muted-foreground mb-1">
                    <span className="font-medium text-foreground">{d.chart?.title || "Leads Generated"}</span>
                    <span className="text-[7px]">Target vs Actual</span>
                  </div>
                  <div className="flex items-end gap-1.5 h-16 pt-2">
                    {bars.map((bar, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-0.5 h-full justify-end">
                        <div
                          style={{ height: `${(bar.value / maxBar) * 100}%` }}
                          className="w-full rounded-t bg-accent/80 transition-all"
                        />
                        <span className="text-[7px] text-muted-foreground">{bar.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Table */}
                <div className="col-span-5 p-2 rounded border border-border/60 bg-card/60 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[8px] text-muted-foreground mb-1">
                    <span className="font-medium text-foreground">{d.table?.title || "Active Campaigns"}</span>
                    <ArrowUpRight size={8} />
                  </div>
                  <div className="flex flex-col gap-1 overflow-hidden">
                    {rows.slice(0, 3).map((r, i) => (
                      <div key={i} className="flex items-center justify-between text-[8px] border-b border-border/30 pb-0.5">
                        <span className="truncate text-foreground font-medium max-w-[65%]">{r.title}</span>
                        <span className="text-emerald-400 text-[7px] bg-emerald-950/40 px-1 py-0.2 rounded border border-emerald-800/40">{r.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </LaptopScroll>
    </div>
  );
}
