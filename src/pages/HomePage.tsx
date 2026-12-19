import HeroFluidDashboard from "@/components/sections/hero/HeroFluidDashboard";
import FeaturesFluidUseCases from "@/components/sections/features/FeaturesFluidUseCases";
import PricingFluidPlans from "@/components/sections/pricing/PricingFluidPlans";
import MetricsSparkTiles from "@/components/sections/metrics/MetricsSparkTiles";
import TestimonialGlassSlider from "@/components/sections/testimonial/TestimonialGlassSlider";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroFluidDashboard" data-webild-section-id="HeroFluidDashboard-1" data-section="hero">
        <HeroFluidDashboard
          tag="Next-Gen AI Agents"
          title="Scale Your Marketing with Autonomous Agents"
          mutedTitle="with Autonomous Agents"
          typewriterWords={[
            "Autonomous Agents",
            "AI Agents",
            "Automated Growth",
            "Marketing Automation"
          ]}
          description="Minion AI allows you to create, deploy, and manage intelligent AI agents that handle your marketing automation, freeing you to focus on growth."
          primaryButton={{
            text: "Build Your Agent",
            href: "#contact"
          }}
          secondaryButton={{
            text: "See How It Works",
            href: "#services"
          }}
          variant="chart"
          dashboard={{
            appName: "Minion AI",
            menuLabel: "Menu",
            navItems: [
              {
                label: "Overview",
                icon: "overview"
              },
              {
                label: "Agents",
                icon: "users"
              },
              {
                label: "Campaigns",
                icon: "chart"
              },
              {
                label: "Workflows",
                icon: "folder"
              },
              {
                label: "Analytics",
                icon: "file"
              }
            ],
            activeIndex: 0,
            generalLabel: "General",
            generalItems: [
              {
                label: "Settings",
                icon: "settings"
              },
              {
                label: "Help Center",
                icon: "help"
              }
            ],
            pageTitle: "Agent Control Center",
            greeting: "Welcome back, Rachel",
            subline: "Your autonomous marketing agents are running smoothly.",
            stats: [
              {
                label: "Time Saved",
                value: "75%",
                delta: "+12%",
                points: [
                  4,
                  6,
                  8,
                  9,
                  12,
                  15,
                  18,
                  22
                ]
              },
              {
                label: "Leads Generated",
                value: "4,280",
                delta: "+3x",
                points: [
                  10,
                  15,
                  20,
                  35,
                  45,
                  60,
                  85,
                  110
                ]
              }
            ],
            chart: {
              title: "Leads Generated",
              legend: [
                "Generated",
                "Target"
              ],
              bars: [
                {
                  label: "Jan",
                  value: 1200,
                  target: 1500
                },
                {
                  label: "Feb",
                  value: 2400,
                  target: 2000
                },
                {
                  label: "Mar",
                  value: 3800,
                  target: 3000
                },
                {
                  label: "Apr",
                  value: 4500,
                  target: 4000
                },
                {
                  label: "May",
                  value: 5200,
                  target: 4500
                },
                {
                  label: "Jun",
                  value: 6800,
                  target: 5500
                }
              ]
            },
            table: {
              title: "Active Campaigns",
              columns: [
                "Campaign",
                "Status"
              ],
              rows: [
                {
                  title: "Email Nurture Flow",
                  meta: "Lead Conversion",
                  value: "Active"
                },
                {
                  title: "Ad Copy Generator",
                  meta: "Paid Social",
                  value: "Active"
                },
                {
                  title: "SEO Content Engine",
                  meta: "Organic Growth",
                  value: "Running"
                }
              ]
            },
            promo: {
              title: "Deploy AI Agents",
              text: "Scale your automated outreach campaign today.",
              progress: 0.88,
              button: {
                text: "Inquire Now",
                href: "#contact"
              }
            }
          }}
          introDelay={0.2}
        />
      </div>

      <div id="services" data-webild-section="FeaturesFluidUseCases" data-webild-section-id="FeaturesFluidUseCases-1" data-section="services">
        <FeaturesFluidUseCases
          label="Capabilities"
          variant="status"
          title="Why Minion AI? Automated growth."
          mutedTitle="Automated growth."
          description="Powerful automation that actually delivers results for your marketing campaigns."
          items={[
            {
              title: "Rapid Deployment",
              heading: "Launch AI agents in minutes, not months.",
              description: "Deploy autonomous marketing bots that set up campaigns, create content, and optimize reach.",
              points: [
                "Instant agent creation",
                "Pre-built marketing workflows",
                "Automated multichannel setup"
              ],
              panel: {
                variant: "status",
                icon: "rocket",
                title: "Agent Deployment",
                meta: "Active status",
                rows: [
                  {
                    name: "Content Bot Alpha",
                    status: "Active",
                    tone: "done"
                  },
                  {
                    name: "Ad Optimizer",
                    status: "Publishing",
                    tone: "pending"
                  },
                  {
                    name: "Lead Nurture Agent",
                    status: "Scheduled",
                    tone: "pending"
                  }
                ],
                note: "3 marketing agents deployed and running across active channels.",
                action: "Deploy agent"
              }
            },
            {
              title: "Secure Infrastructure",
              heading: "Enterprise privacy for your business data.",
              description: "Keep customer data, proprietary assets, and marketing workflows protected with enterprise security.",
              points: [
                "Data encryption at rest",
                "Role-based access controls",
                "Isolated execution environments"
              ],
              panel: {
                variant: "status",
                icon: "building",
                title: "Data Security",
                meta: "System status",
                rows: [
                  {
                    name: "Encrypted Pipeline",
                    status: "Verified",
                    tone: "done"
                  },
                  {
                    name: "Access Logs",
                    status: "Compliant",
                    tone: "done"
                  },
                  {
                    name: "Data Sandbox",
                    status: "Isolated",
                    tone: "done"
                  }
                ],
                note: "All campaign workflows run within isolated enterprise sandboxes.",
                action: "View security"
              }
            },
            {
              title: "Insight Driven",
              heading: "Automated analytics to track performance.",
              description: "Monitor campaign conversions, engagement rates, and performance with automated intelligence.",
              points: [
                "Real-time KPI tracking",
                "Automated campaign reports",
                "3x ROI increase"
              ],
              panel: {
                variant: "metrics",
                icon: "chart",
                title: "Performance",
                meta: "Last 30 days",
                stats: [
                  {
                    label: "Time Saved",
                    value: "75%",
                    delta: "+15%"
                  },
                  {
                    label: "ROI Increase",
                    value: "3x",
                    delta: "+200%"
                  }
                ],
                chart: [
                  40,
                  55,
                  62,
                  70,
                  85,
                  92,
                  99
                ],
                chartType: "line",
                action: "View report"
              }
            },
            {
              title: "Autonomous Execution",
              heading: "Execute marketing campaigns 24/7 without intervention.",
              description: "Let AI agents handle lead nurturing, content scheduling, and ad optimization continuously.",
              points: [
                "24/7 campaign execution",
                "Adaptive target audience",
                "Precision rate of 99%"
              ],
              panel: {
                variant: "timeline",
                icon: "tasks",
                title: "Agent Workflow",
                meta: "Daily sequence",
                steps: [
                  {
                    name: "Audience segmented",
                    time: "08:00 AM",
                    done: true
                  },
                  {
                    name: "Campaign created",
                    time: "09:30 AM",
                    done: true
                  },
                  {
                    name: "Multichannel post",
                    time: "10:00 AM",
                    done: true
                  },
                  {
                    name: "Leads scored",
                    time: "05:00 PM"
                  }
                ],
                action: "View workflow"
              }
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFluidPlans" data-webild-section-id="PricingFluidPlans-1" data-section="pricing">
        <PricingFluidPlans
          label="Agent Marketplace"
          title="Diverse AI Solutions"
          mutedTitle="for automated growth."
          description="Deploy specialized autonomous agents designed to handle specific marketing and business functions with precision."
          items={[
            {
              name: "Outreach Agent",
              price: "$49",
              period: "/month",
              description: "Personalized automated sales outreach and lead acquisition.",
              features: [
                "Personalized email sequences",
                "Automated lead discovery",
                "Real-time engagement tracking",
                "Seamless CRM integration"
              ],
              button: {
                text: "Request inquiry",
                href: "#contact"
              }
            },
            {
              name: "Content Pilot",
              price: "$149",
              period: "/month",
              description: "Automated SEO content generation and cross-platform publishing.",
              features: [
                "Automated SEO content",
                "Multi-channel publishing",
                "Keyword research engine",
                "Performance analytics sync",
                "Brand voice adaptation"
              ],
              button: {
                text: "Request inquiry",
                href: "#contact"
              }
            },
            {
              name: "Enterprise Suite",
              price: "Custom",
              period: "",
              description: "Custom autonomous agent creator for complex business workflows.",
              features: [
                "Unlimited custom agents",
                "Full workflow automation",
                "99% precision processing",
                "75% operational time saved",
                "Dedicated integration team",
                "Priority technical support"
              ],
              button: {
                text: "Talk to sales",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsSparkTiles" data-webild-section-id="MetricsSparkTiles-1" data-section="metrics">
        <MetricsSparkTiles
          tag="Performance"
          title="Proven Impact"
          mutedTitle="Driven by AI."
          description="The numbers behind automated efficiency and scalable marketing performance."
          items={[
            {
              value: 75,
              suffix: "%",
              label: "Average time saved"
            },
            {
              value: 3,
              suffix: "x",
              label: "Average ROI increase"
            },
            {
              value: 99,
              suffix: "%",
              label: "AI campaign accuracy rate"
            },
            {
              value: 500,
              suffix: "+",
              label: "Active marketing agents"
            }
          ]}
          feature={{
            variant: "ring",
            label: "Hours saved per agent monthly",
            value: 120,
            suffix: " hrs",
            delta: "+28.5%",
            points: [
              15,
              25,
              40,
              55,
              70,
              85,
              100,
              120
            ]
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassSlider" data-webild-section-id="TestimonialGlassSlider-1" data-section="testimonial">
        <TestimonialGlassSlider
          label="Trusted by"
          title="Customer Success stories"
          mutedTitle="stories"
          description="What industry leaders say about Minion AI."
          items={[
            {
              quote: "Minion AI changed how we handle lead acquisition forever.",
              name: "Alex R.",
              role: "Marketing Director",
              metric: "3x ROI",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-businessman-smiling-camera_1163-4660.jpg"
            },
            {
              quote: "Automation is now a core part of our business strategy thanks to Minion AI.",
              name: "Samantha C.",
              role: "CEO",
              metric: "75% saved",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-woman-black-blazer-portrait_23-2152009548.jpg"
            },
            {
              quote: "The agents are incredibly easy to deploy and very reliable.",
              name: "Jordan S.",
              role: "Growth Specialist",
              metric: "99% precision",
              imageSrc: "https://img.b2bpic.net/free-photo/cool-young-handsome-smiling-man-casual-outfit-sitting-table-working-laptop_285396-1832.jpg"
            },
            {
              quote: "Simple, intuitive, and highly effective for our sales team.",
              name: "Taylor Wu",
              role: "Founder",
              metric: "100% automated",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-white-shirt-showing-emotions-blue_1303-29749.jpg"
            },
            {
              quote: "Best investment we've made in automation tooling this year.",
              name: "Morgan L.",
              role: "Product Lead",
              metric: "5/5 rating",
              imageSrc: "https://img.b2bpic.net/free-photo/joyful-man-white-tshirt-jacket-smiling-brown-background_197531-26657.jpg"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqStickyAccordion" data-webild-section-id="FaqStickyAccordion-1" data-section="faq">
        <FaqStickyAccordion
          label="Questions"
          title="Frequently Asked"
          mutedTitle="Clear Answers"
          description="Everything you need to know about creating autonomous marketing agents with Minion AI."
          items={[
            {
              question: "Is my data secure?",
              answer: "Yes, all data processed through our agents is encrypted."
            },
            {
              question: "Can I customize agents?",
              answer: "Absolutely, our agent creation tools are fully extensible."
            },
            {
              question: "Do I need technical skills?",
              answer: "No, Minion AI is designed for business teams."
            },
            {
              question: "Is there a free trial?",
              answer: "Yes, get started with a 14-day free trial on us."
            },
            {
              question: "How fast can I launch an agent?",
              answer: "You can build and deploy your first autonomous marketing agent in under ten minutes using our intuitive setup flow."
            },
            {
              question: "What performance results can I expect?",
              answer: "Minion AI agents achieve a 99% precision rate, saving teams up to 75% of their time while delivering a 3x ROI increase."
            }
          ]}
          contactCard={{
            title: "Still have questions?",
            description: "Send an inquiry to our team and we will respond promptly.",
            button: {
              text: "Contact Us",
              href: "#contact"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/financial-application-ui-pc-screen-showing-company-revenue_482257-119232.jpg",
            imageAlt: "Financial application UI on PC screen showing company revenue"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactFluidForm" data-webild-section-id="ContactFluidForm-1" data-section="contact">
        <ContactFluidForm
          tag="Join Us"
          title="Build your marketing superpower"
          mutedTitle="marketing superpower"
          nameLabel="Your Name"
          emailLabel="Work Email"
          companyLabel="Company"
          messageLabel="Agent Details"
          submitText="Contact Sales"
          variant="status"
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woman-model-demonstrating-cloths_1303-30888.jpg",
              imageAlt: "Woman model demonstrating cloths",
              initials: "RP"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-happy-businessman-standing-office_23-2147899580.jpg",
              imageAlt: "Portrait of a happy businessman standing in office",
              initials: "CW"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/happy-young-business-woman-standing-posing-co-working-coffee-shop-interior-looking-camera-smiling_74855-10038.jpg",
              imageAlt: "Happy young business woman standing and posing in co-working or coffee shop interior, looking at camera and smiling",
              initials: "GK"
            }
          ]}
          note="Replies in under 1 hour"
          successText="Message sent, thank you"
          sendingText="Sending..."
          errorText="Not sent, please try again"
          placeholders={{
            name: "Rachel Price",
            company: "Growth Media",
            message: "Tell us about your automation goals"
          }}
        />
      </div>
    </>
  );
}
