import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle2,
  Sparkle,
  Bot,
  Zap,
  ArrowRight,
  ShieldCheck,
  Settings,
  Play,
  Copy,
  Check,
  Users,
  Clock,
  ChevronRight,
  Rocket,
  Gift,
  FileText,
  Headphones,
  Sliders,
  Database,
  Mail,
  Share2,
  Plus
} from "lucide-react";
import Reveal from "@/components/kit/Reveal";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

type AgentTemplate = {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  metric: string;
  speed: string;
  status: "ready" | "deployed";
};

type Integration = {
  id: string;
  name: string;
  category: string;
  connected: boolean;
  iconName: string;
};

const INITIAL_TEMPLATES: AgentTemplate[] = [
  {
    id: "outreach-alpha",
    name: "Outreach Bot Alpha",
    category: "Sales & Acquisition",
    description: "Automated hyper-personalized cold outreach, lead enrichment, and instant follow-up sequences.",
    features: ["Personalized Email Flows", "Real-time Prospect Scoring", "CRM Auto-Sync"],
    metric: "Automated Lead Capture",
    speed: "Quick setup",
    status: "ready"
  },
  {
    id: "content-pilot",
    name: "SEO Content Pilot",
    category: "Organic Growth",
    description: "Generates high-ranking blog articles, meta descriptions, and multi-platform content in your brand voice.",
    features: ["Keyword Trend Analysis", "Auto Social Cross-Posting", "Brand Voice Tuning"],
    metric: "Accelerated Content Reach",
    speed: "Instant deploy",
    status: "ready"
  },
  {
    id: "lead-nurture",
    name: "Lead Qualifier & Nurture",
    category: "Conversion",
    description: "Intelligent chat agent that answers inquiries, qualifies prospects, and books sales demos.",
    features: ["Calendar Booking Sync", "Multi-Language Support", "Intent Recognition"],
    metric: "Automated Lead Qualification",
    speed: "Pre-configured",
    status: "ready"
  },
  {
    id: "ad-optimizer",
    name: "Ad Campaign Optimizer",
    category: "Paid Media",
    description: "Monitors paid ad metrics across platforms and continuously adjusts bids and creative targeting for peak ROI.",
    features: ["Automated Bid Rules", "Creative Fatigue Alerts", "ROI Max Engine"],
    metric: "Optimized Ad Performance",
    speed: "Fast setup",
    status: "ready"
  }
];

const INITIAL_INTEGRATIONS: Integration[] = [
  { id: "hubspot", name: "HubSpot CRM", category: "CRM & Sales", connected: true, iconName: "Database" },
  { id: "salesforce", name: "Salesforce", category: "CRM & Sales", connected: false, iconName: "Database" },
  { id: "gmail", name: "Google Workspace", category: "Email", connected: true, iconName: "Mail" },
  { id: "linkedin", name: "LinkedIn Sales Nav", category: "Social Outreach", connected: false, iconName: "Share2" },
  { id: "slack", name: "Slack Notifications", category: "Team Alerts", connected: true, iconName: "Globe" }
];

const ONBOARDING_STEPS = [
  {
    id: 1,
    title: "1. Select Agent Template",
    description: "Choose a pre-built autonomous agent tailored to your growth goals."
  },
  {
    id: 2,
    title: "2. Connect Tools & Data",
    description: "Authorize your email, CRM, and communication channels safely."
  },
  {
    id: 3,
    title: "3. Launch & Monitor",
    description: "Set campaign parameters and activate 24/7 autonomous execution."
  }
];

const FAQS = [
  {
    question: "How do I configure my first autonomous agent?",
    answer: "Simply pick a template from the 'Ready-to-Deploy Minions' section below, click 'Deploy Agent', and follow the setup wizard to connect your email or CRM."
  },
  {
    question: "Can I customize the agent's tone and brand voice?",
    answer: "Yes! In your Agent Settings, you can upload existing content, brand guidelines, or pitch decks to train your agent to communicate in your exact brand style."
  },
  {
    question: "Are my API keys and prospect data secure?",
    answer: "Absolutely. All credentials and data pipelines are encrypted at rest using AES encryption with isolated sandbox execution environments."
  },
  {
    question: "What happens after my trial period?",
    answer: "Your agents remain active. You can upgrade to a higher tier plan or continue with our flexible pay-as-you-go model with no hidden charges."
  }
];

export default function AfterSignUpPage() {
  const kit = useKitMotion();
  const [activeStep, setActiveStep] = useState(1);
  const [templates, setTemplates] = useState<AgentTemplate[]>(INITIAL_TEMPLATES);
  const [integrations, setIntegrations] = useState<Integration[]>(INITIAL_INTEGRATIONS);
  const [claimedBonus, setClaimedBonus] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const toggleAgentDeploy = (id: string) => {
    setTemplates((prev) =>
      prev.map((tmpl) =>
        tmpl.id === id
          ? { ...tmpl, status: tmpl.status === "ready" ? "deployed" : "ready" }
          : tmpl
      )
    );
  };

  const toggleIntegration = (id: string) => {
    setIntegrations((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, connected: !item.connected } : item
      )
    );
  };

  const copyApiKey = () => {
    navigator.clipboard.writeText("mn_live_sandbox_key");
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2500);
  };

  const deployedCount = templates.filter((t) => t.status === "deployed").length;

  return (
    <div className="relative isolate min-h-svh bg-background text-foreground pb-[var(--section-space)]">
      {/* Top Banner / Confirmation Accent */}
      <div className="w-full bg-accent/10 border-b border-accent/20 py-3 px-4 text-center">
        <div className="mx-auto flex items-center justify-center gap-2 text-[length:var(--text-small)] font-medium text-accent">
          <CheckCircle2 size={16} />
          <span>Registration Successful! Your Minion AI Agent workspace has been initialized.</span>
        </div>
      </div>

      {/* Main Container */}
      <div className="mx-auto w-[var(--container)] pt-8 md:pt-12">
        {/* Hero Welcome Header */}
        <div className="grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <Reveal variant="fade" delay={0.1}>
              <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-1.5 text-foreground/85">
                <Sparkle aria-hidden="true" size={13} fill="currentColor" className="text-accent" />
                <span className="text-[length:var(--text-small)] font-medium leading-none">Account Overview & Onboarding</span>
              </div>
            </Reveal>

            <MutedAccentTitle
              text="Welcome to Minion AI!"
              muted="Your Agent Command Center"
              as="h1"
              className="mt-2 text-[length:var(--text-h1)] max-w-[18ch]"
            />

            <Reveal variant="up" delay={0.2}>
              <p className="text-[length:var(--text-body-lg)] text-muted-foreground max-w-[56ch] leading-relaxed">
                Your workspace is setup and ready. Deploy pre-configured autonomous AI agents to automate your marketing outreach, content creation, and lead nurture in seconds.
              </p>
            </Reveal>

            {/* Account Readiness Status Bar */}
            <Reveal variant="up" delay={0.3}>
              <div className="kit-card mt-2 p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                    <Rocket size={20} />
                  </div>
                  <div>
                    <h3 className="text-[length:var(--text-small)] font-semibold text-foreground">
                      Onboarding Status: Ready for Deployment
                    </h3>
                    <p className="text-[length:var(--text-label)] text-muted-foreground">
                      {deployedCount > 0
                        ? `${deployedCount} agent(s) currently active & running`
                        : "Complete quickstart to launch your first agent"}
                    </p>
                  </div>
                </div>
                <div className="w-full sm:w-auto flex items-center gap-2">
                  <button
                    onClick={() => setActiveStep(activeStep === 3 ? 1 : activeStep + 1)}
                    className="btn-primary w-full sm:w-auto"
                  >
                    <span>{activeStep === 3 ? "Review Setup" : "Continue Quickstart"}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Quick Metrics & Live Status Box */}
          <div className="lg:col-span-5">
            <Reveal variant="up" delay={0.25}>
              <div className="kit-card p-6">
                <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[length:var(--text-small)] font-medium text-foreground">
                      Workspace Status
                    </span>
                  </div>
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[length:var(--text-label)] text-muted-foreground font-mono">
                    Workspace: Active
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[var(--radius)] border border-border bg-background p-3.5">
                    <p className="text-[length:var(--text-label)] text-muted-foreground">Active Agents</p>
                    <p className="mt-1 text-[length:var(--text-h2)] font-semibold text-foreground tabular-nums">
                      {deployedCount} <span className="text-xs text-muted-foreground font-normal">Active</span>
                    </p>
                  </div>
                  <div className="rounded-[var(--radius)] border border-border bg-background p-3.5">
                    <p className="text-[length:var(--text-label)] text-muted-foreground">AI Credits</p>
                    <p className="mt-1 text-[length:var(--text-h2)] font-semibold text-accent tabular-nums">
                      {claimedBonus ? "Bonus Active" : "Standard"}
                    </p>
                  </div>
                  <div className="rounded-[var(--radius)] border border-border bg-background p-3.5">
                    <p className="text-[length:var(--text-label)] text-muted-foreground">API Status</p>
                    <p className="mt-1 text-[length:var(--text-small)] font-medium text-accent flex items-center gap-1.5">
                      <ShieldCheck size={14} /> Connected
                    </p>
                  </div>
                  <div className="rounded-[var(--radius)] border border-border bg-background p-3.5">
                    <p className="text-[length:var(--text-label)] text-muted-foreground">Trial Status</p>
                    <p className="mt-1 text-[length:var(--text-small)] font-medium text-foreground">
                      Active
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-[length:var(--text-label)] text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} /> Auto-sync active
                  </span>
                  <span className="text-accent font-medium">Enterprise SSL Protected</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* Interactive Quickstart Steps */}
        {/* ------------------------------------------------------------- */}
        <section className="mt-[clamp(3rem,5vw,5rem)]">
          <div className="flex flex-col gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-foreground/85 self-start">
              <Sparkle aria-hidden="true" size={12} fill="currentColor" className="text-accent" />
              <p className="text-[length:var(--text-small)]">Setup Guide</p>
            </div>
            <MutedAccentTitle
              text="Quickstart Onboarding"
              muted="Guide"
              as="h2"
              className="mt-2 text-[length:var(--text-h1)]"
            />
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground max-w-[50ch]">
              Follow these three simple steps to launch your autonomous agent workflows.
            </p>
          </div>

          {/* Step Selector Tabs */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-[var(--gap)]">
            {ONBOARDING_STEPS.map((step) => {
              const isCurrent = activeStep === step.id;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`kit-card flex flex-col text-left p-5 transition-colors duration-200 ${
                    isCurrent
                      ? "border-accent bg-accent/10"
                      : "hover:border-border/80"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[length:var(--text-small)] font-semibold ${isCurrent ? "text-accent" : "text-foreground"}`}>
                      {step.title}
                    </span>
                    {activeStep > step.id ? (
                      <CheckCircle2 size={16} className="text-accent" />
                    ) : (
                      <span className={`size-2 rounded-full ${isCurrent ? "bg-accent" : "bg-muted-foreground/40"}`} />
                    )}
                  </div>
                  <p className="mt-2 text-[length:var(--text-label)] text-muted-foreground line-clamp-2">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Step Detail Content Panel */}
          <div className="kit-card mt-6 p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {activeStep === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: kit.fast }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
                      <Bot size={20} />
                    </div>
                    <div>
                      <h3 className="text-[length:var(--text-h3)] font-semibold text-foreground">
                        Step 1: Pick an Agent Template
                      </h3>
                      <p className="text-[length:var(--text-small)] text-muted-foreground">
                        Select a specialized AI agent designed for your specific business goal.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {templates.slice(0, 2).map((tmpl) => (
                      <div
                        key={tmpl.id}
                        className={`p-4 rounded-[var(--radius)] border flex flex-col justify-between gap-3 ${
                          tmpl.status === "deployed"
                            ? "border-accent/40 bg-accent/5"
                            : "border-border bg-background"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[length:var(--text-label)] font-medium text-accent">
                              {tmpl.category}
                            </span>
                            <span className="text-[length:var(--text-label)] text-muted-foreground">
                              {tmpl.speed}
                            </span>
                          </div>
                          <h4 className="mt-1 text-[length:var(--text-h3)] font-semibold text-foreground">
                            {tmpl.name}
                          </h4>
                          <p className="mt-1 text-[length:var(--text-small)] text-muted-foreground">
                            {tmpl.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-border">
                          <span className="text-[length:var(--text-label)] font-semibold text-accent">
                            {tmpl.metric}
                          </span>
                          <button
                            onClick={() => toggleAgentDeploy(tmpl.id)}
                            className={tmpl.status === "deployed" ? "btn-secondary text-accent" : "btn-primary"}
                          >
                            {tmpl.status === "deployed" ? "Deployed ✓" : "Quick Deploy"}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end pt-2">
                    <button onClick={() => setActiveStep(2)} className="btn-primary">
                      <span>Next: Connect Channels</span>
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </motion.div>
              )}

              {activeStep === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: kit.fast }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
                      <Sliders size={20} />
                    </div>
                    <div>
                      <h3 className="text-[length:var(--text-h3)] font-semibold text-foreground">
                        Step 2: Connect Your Growth Tools
                      </h3>
                      <p className="text-[length:var(--text-small)] text-muted-foreground">
                        Link your CRM and email accounts so your Minions can run workflows autonomously.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {integrations.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 rounded-[var(--radius)] border border-border bg-background flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="size-9 rounded-md bg-secondary flex items-center justify-center text-foreground">
                            {item.iconName === "Database" && <Database size={18} />}
                            {item.iconName === "Mail" && <Mail size={18} />}
                            {item.iconName === "Share2" && <Share2 size={18} />}
                            {item.iconName === "Globe" && <Share2 size={18} />}
                          </div>
                          <div>
                            <p className="text-[length:var(--text-small)] font-semibold text-foreground">
                              {item.name}
                            </p>
                            <p className="text-[length:var(--text-label)] text-muted-foreground">
                              {item.category}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => toggleIntegration(item.id)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                            item.connected
                              ? "bg-accent/15 text-accent border border-accent/30"
                              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                          }`}
                        >
                          {item.connected ? "Connected" : "Connect"}
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between pt-2">
                    <button onClick={() => setActiveStep(1)} className="btn-secondary">
                      Back
                    </button>
                    <button onClick={() => setActiveStep(3)} className="btn-primary">
                      <span>Next: Launch Schedule</span>
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </motion.div>
              )}

              {activeStep === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: kit.fast }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
                      <Zap size={20} />
                    </div>
                    <div>
                      <h3 className="text-[length:var(--text-h3)] font-semibold text-foreground">
                        Step 3: Launch Autonomous Schedule
                      </h3>
                      <p className="text-[length:var(--text-small)] text-muted-foreground">
                        Set your execution schedule and activate instant continuous autonomous monitoring.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[var(--radius)] border border-border bg-background p-5 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-border">
                      <span className="text-[length:var(--text-small)] font-medium text-foreground">
                        Execution Frequency
                      </span>
                      <span className="text-[length:var(--text-small)] text-accent font-medium">
                        Continuous Real-Time
                      </span>
                    </div>

                    <div className="flex items-center justify-between pb-3 border-b border-border">
                      <span className="text-[length:var(--text-small)] font-medium text-foreground">
                        API Security Sandbox
                      </span>
                      <span className="text-[length:var(--text-small)] text-accent font-medium flex items-center gap-1">
                        <ShieldCheck size={14} /> Active & Encrypted
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[length:var(--text-small)] font-medium text-foreground">
                        Daily Lead Limit Threshold
                      </span>
                      <span className="text-[length:var(--text-small)] text-foreground font-semibold">
                        High Volume Cap
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button onClick={() => setActiveStep(2)} className="btn-secondary">
                      Back
                    </button>
                    <a href="#templates" className="btn-primary">
                      <span>View All Ready Minions</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* Agent Templates Marketplace */}
        {/* ------------------------------------------------------------- */}
        <section id="templates" className="mt-[clamp(3rem,5vw,5rem)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-foreground/85">
                <Sparkle aria-hidden="true" size={12} fill="currentColor" className="text-accent" />
                <p className="text-[length:var(--text-small)]">Ready-to-Deploy Minions</p>
              </div>
              <MutedAccentTitle
                text="Available Autonomous"
                muted="AI Agents"
                as="h2"
                className="mt-3 text-[length:var(--text-h1)]"
              />
              <p className="mt-2 text-[length:var(--text-body-lg)] text-muted-foreground max-w-[60ch]">
                Choose from pre-built AI bots optimized for lead generation, content creation, sales outreach, and campaign tracking.
              </p>
            </div>
            <div className="text-[length:var(--text-small)] font-medium text-accent">
              Active Deployment: {deployedCount} of {templates.length} Active
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--gap)]">
            {templates.map((tmpl) => {
              const isDeployed = tmpl.status === "deployed";
              return (
                <div
                  key={tmpl.id}
                  className={`kit-card group relative p-6 flex flex-col justify-between transition-colors duration-300 ${
                    isDeployed ? "border-accent/50 bg-accent/[0.03]" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[length:var(--text-label)] font-semibold text-accent uppercase tracking-wider">
                        {tmpl.category}
                      </span>
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[length:var(--text-label)] font-medium ${
                        isDeployed ? "bg-accent/20 text-accent" : "bg-secondary text-muted-foreground"
                      }`}>
                        <span className={`size-1.5 rounded-full ${isDeployed ? "bg-accent animate-pulse" : "bg-muted-foreground"}`} />
                        {isDeployed ? "Active & Running" : "Ready to Deploy"}
                      </span>
                    </div>

                    <h3 className="mt-3 text-[length:var(--text-h3)] font-semibold text-foreground">
                      {tmpl.name}
                    </h3>
                    <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                      {tmpl.description}
                    </p>

                    {/* Features List */}
                    <ul className="mt-4 space-y-2 border-t border-border/70 pt-4">
                      {tmpl.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-[length:var(--text-small)] text-foreground/90">
                          <CheckCircle2 size={14} className="text-accent shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                    <div>
                      <p className="text-[length:var(--text-label)] text-muted-foreground">Expected Impact</p>
                      <p className="text-[length:var(--text-small)] font-semibold text-accent">
                        {tmpl.metric}
                      </p>
                    </div>

                    <button
                      onClick={() => toggleAgentDeploy(tmpl.id)}
                      className={isDeployed ? "btn-secondary text-accent" : "btn-primary"}
                    >
                      {isDeployed ? (
                        <>
                          <Check size={15} /> Deployed
                        </>
                      ) : (
                        <>
                          <Play size={14} /> Deploy Agent
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* Starter Perks & Developer Tools */}
        {/* ------------------------------------------------------------- */}
        <section className="mt-[clamp(3rem,5vw,5rem)] grid grid-cols-1 lg:grid-cols-3 gap-[var(--gap)]">
          {/* Perk 1: Claim Free Tokens */}
          <div className="kit-card p-6 flex flex-col justify-between">
            <div>
              <div className="size-11 rounded-lg bg-accent/15 text-accent flex items-center justify-center mb-4">
                <Gift size={22} />
              </div>
              <h3 className="text-[length:var(--text-h3)] font-semibold text-foreground">
                Claim Welcome Bonus Tokens
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                Get extra AI processing tokens added directly to your account balance to jumpstart your campaigns.
              </p>
            </div>
            <div className="mt-6">
              <button
                onClick={() => setClaimedBonus(true)}
                disabled={claimedBonus}
                className={`w-full ${claimedBonus ? "btn-secondary text-accent" : "btn-primary"}`}
              >
                {claimedBonus ? "Bonus Tokens Claimed ✓" : "Claim Welcome Bonus Tokens"}
              </button>
            </div>
          </div>

          {/* Perk 2: API Keys & Integration */}
          <div className="kit-card p-6 flex flex-col justify-between">
            <div>
              <div className="size-11 rounded-lg bg-accent/15 text-accent flex items-center justify-center mb-4">
                <Settings size={22} />
              </div>
              <h3 className="text-[length:var(--text-h3)] font-semibold text-foreground">
                Developer API Credentials
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                Connect your custom webhooks or access our GraphQL & REST API for custom workflow automation.
              </p>
              <div className="mt-3 rounded-[var(--radius)] bg-background border border-border p-2.5 flex items-center justify-between">
                <code className="text-xs font-mono text-muted-foreground truncate">
                  mn_live_sandbox_key
                </code>
                <button
                  onClick={copyApiKey}
                  className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Copy API Key"
                >
                  {copiedKey ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
                </button>
              </div>
            </div>
            <div className="mt-6">
              <a href="#faq" className="btn-secondary w-full justify-center">
                <FileText size={14} /> View API Documentation
              </a>
            </div>
          </div>

          {/* Perk 3: Specialist Onboarding */}
          <div className="kit-card p-6 flex flex-col justify-between">
            <div>
              <div className="size-11 rounded-lg bg-accent/15 text-accent flex items-center justify-center mb-4">
                <Headphones size={22} />
              </div>
              <h3 className="text-[length:var(--text-h3)] font-semibold text-foreground">
                Specialist Onboarding Session
              </h3>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                Book a complimentary strategy session with a Minion AI automation expert to set up your workflow.
              </p>
            </div>
            <div className="mt-6">
              <a
                href="/#contact"
                className="btn-secondary w-full justify-center"
              >
                <Users size={14} /> Schedule Strategy Call
              </a>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* Onboarding FAQ Accordion */}
        {/* ------------------------------------------------------------- */}
        <section className="mt-[clamp(3rem,5vw,5rem)]">
          <div className="text-center max-w-[600px] mx-auto mb-10">
            <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-foreground/85 mb-3">
              <Sparkle aria-hidden="true" size={12} fill="currentColor" className="text-accent" />
              <p className="text-[length:var(--text-small)]">Questions</p>
            </div>
            <MutedAccentTitle
              text="Frequently Asked Onboarding"
              muted="Questions"
              as="h2"
              className="text-[length:var(--text-h1)] mx-auto"
            />
            <p className="mt-2 text-[length:var(--text-body-lg)] text-muted-foreground">
              Everything you need to know to get the most out of your Minion AI workspace.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {FAQS.map((faq, idx) => {
              const isExpanded = expandedFaq === idx;
              return (
                <div
                  key={idx}
                  className="kit-card overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setExpandedFaq(isExpanded ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left font-medium text-foreground text-[length:var(--text-h3)]"
                  >
                    <span>{faq.question}</span>
                    <motion.div
                      animate={{ rotate: isExpanded ? 45 : 0 }}
                      transition={{ duration: kit.fast }}
                      className="grid size-7 shrink-0 place-items-center rounded-md border border-border text-foreground"
                    >
                      <Plus size={14} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: kit.fast }}
                        className="px-5 pb-5 text-[length:var(--text-body)] text-muted-foreground leading-relaxed border-t border-border/50 pt-3"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
