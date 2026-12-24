import { Outlet } from "react-router-dom";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarLoginTab
          brand="Minion AI"
          navItems={[
            {
              name: "Features",
              href: "/#services"
            },
            {
              name: "Solutions",
              href: "/#pricing"
            },
            {
              name: "Impact",
              href: "/#metrics"
            },
            {
              name: "Testimonials",
              href: "/#testimonial"
            },
            {
              name: "FAQ",
              href: "/#faq"
            }
          ]}
          primaryButton={{
            text: "Sign Up",
            href: "/after-signup"
          }}
          secondaryButton={{
            text: "Contact Us",
            href: "/#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterSubscribeWordmark
          brand="Minion AI Inc"
          description="Deploy autonomous AI agents to automate marketing workflows, capture leads, and scale your growth."
          subscribe={{
            placeholder: "Enter your work email",
            button: "Subscribe"
          }}
          columns={[
            {
              title: "Product",
              links: [
                {
                  text: "Autonomous Agents",
                  href: "#hero"
                },
                {
                  text: "Marketing Automation",
                  href: "#services"
                },
                {
                  text: "Pricing Plans",
                  href: "#pricing"
                },
                {
                  text: "Performance Metrics",
                  href: "#metrics"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About Minion AI",
                  href: "#hero"
                },
                {
                  text: "Client Success",
                  href: "#testimonial"
                },
                {
                  text: "Contact Sales",
                  href: "#contact"
                },
                {
                  text: "Inquiries",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Resources",
              links: [
                {
                  text: "Frequently Asked",
                  href: "#faq"
                },
                {
                  text: "Capabilities",
                  href: "#services"
                },
                {
                  text: "Proven Impact",
                  href: "#metrics"
                },
                {
                  text: "Support",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Legal",
              links: [
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                },
                {
                  text: "Security",
                  href: "#"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "X / Twitter",
              href: "#"
            },
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "GitHub",
              href: "#"
            }
          ]}
          copyright="© 2026 Minion AI Inc. All rights reserved."
          successText="Thank you for subscribing to updates."
          sendingText="Submitting..."
          errorText="Unable to subscribe. Please try again."
        />
      </footer>
    </div>
  );
}
