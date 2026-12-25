import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="outline" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="Liberty Epoxy"
          navItems={[
            {
              name: "Why Us",
              href: "#about"
            },
            {
              name: "Visualizer",
              href: "#visualizer"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "Instagram",
              href: "#instagram"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Get Free Quote",
            href: "#contact"
          }}
          introDelay={1.7}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="outline" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterLimeWordmark
          description="Transform your garage, residential space, or commercial facility with premium industrial-grade epoxy coatings. Request your customized floor quote today."
          primaryButton={{
            text: "Get Free Quote",
            href: "#contact"
          }}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Floor Gallery",
                  href: "#gallery"
                },
                {
                  text: "Floor Visualizer",
                  href: "#visualizer"
                },
                {
                  text: "Performance",
                  href: "#metrics"
                },
                {
                  text: "Testimonials",
                  href: "#testimonial"
                },
                {
                  text: "Instagram Feed",
                  href: "#instagram"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                },
                {
                  text: "Get a Quote",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Social",
              links: [
                {
                  text: "Instagram",
                  href: "https://www.instagram.com/ant.terry_/"
                },
                {
                  text: "Facebook",
                  href: "#"
                },
                {
                  text: "LinkedIn",
                  href: "#"
                }
              ]
            }
          ]}
          wordmark="Liberty Epoxy"
          city="Dallas"
          timeZone="America/Chicago"
          copyright="©2026 Liberty Epoxy. All rights reserved."
        />
      </footer>
    </div>
  );
}
