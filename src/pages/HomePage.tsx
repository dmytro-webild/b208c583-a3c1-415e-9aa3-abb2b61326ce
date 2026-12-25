import { useState } from "react";
import Media from "@/components/kit/Media";
import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import AboutIntroStatement from "@/components/sections/about/AboutIntroStatement";
import GalleryProjectTrack from "@/components/sections/gallery/GalleryProjectTrack";
import FloorVisualizer from "@/components/sections/visualizer/FloorVisualizer";
import MetricsRingPanel from "@/components/sections/metrics/MetricsRingPanel";
import TestimonialDeepCoverflow from "@/components/sections/testimonial/TestimonialDeepCoverflow";
import FaqGlyphRows from "@/components/sections/faq/FaqGlyphRows";
import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";
import LoaderHairlineColumns from "@/components/loaders/LoaderHairlineColumns";

export default function HomePage() {
  const [quotePrefill, setQuotePrefill] = useState<{ text: string; key: number }>({
    text: "",
    key: 0,
  });

  const handleUseForQuote = (summary: string) => {
    setQuotePrefill((prev) => ({
      text: `${summary}\n\nApproximate square footage & additional notes: `,
      key: prev.key + 1,
    }));
  };

  return (
    <>
      <LoaderHairlineColumns
        brand="Liberty Epoxy"
      /> <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="Durable, Stunning Epoxy Flooring LIberty SoLlutions"
          description="Premium Proffesional grade epoxy coatings for residential and commercial spaces. Custom finishes tailored to your style."
          primaryButton={{
            text: "Get Free Quote",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/structure-indoor-automobile-basement-large_1127-2362.jpg?_wi=2"
          imageAlt="empty industrial parking garage"
          introDelay={1.7}
        />
      </div> <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          label="Our Craft"
          title="Liberty Epoxy blends precision engineering with artistic design to deliver durable epoxy floors that are built to last and look extraordinary."
          button={{
            text: "Explore Finishes",
            href: "#gallery"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/empty-garage-with-parking-lots-with-concrete-ceiling-flooring-pillars-marked-with-numbers_342744-1241.jpg?_wi=2"
          imageAlt="Empty garage with parking lots with concrete ceiling and flooring and pillars marked with numbers"
        />
      </div> <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
        <GalleryProjectTrack
          title="Visualize Your New Home"
          hoverLabel="View Details"
          button={{
            text: "Get Free Quote",
            href: "#contact"
          }}
          items={[
            {
              title: "Garage Transformation",
              imageSrc: "https://img.b2bpic.net/free-photo/spaces-parking-lot_1127-35.jpg?_wi=2",
              imageAlt: "Spaces in a parking lot",
              href: "#contact"
            },
            {
              title: "Modern Living Room",
              imageSrc: "https://img.b2bpic.net/free-photo/neon-robot-vacuum-cleaner_23-2151349198.jpg?_wi=1",
              imageAlt: "Neon robot vacuum cleaner",
              href: "#contact"
            },
            {
              title: "Retail Boutique Shop",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-empty-seats-with-shadows_122409-20.jpg?_wi=1",
              imageAlt: "High angle empty seats with shadows",
              href: "#contact"
            },
            {
              title: "Commercial Warehouse",
              imageSrc: "https://img.b2bpic.net/free-photo/city-built-interior-reflection-sign_1127-2361.jpg?_wi=1",
              imageAlt: "basement playroom light reflective epoxy floor",
              href: "#contact"
            },
            {
              title: "Kitchen & Pantry",
              imageSrc: "https://img.b2bpic.net/free-photo/neon-robot-vacuum-cleaner_23-2151349273.jpg?_wi=1",
              imageAlt: "Neon robot vacuum cleaner",
              href: "#contact"
            },
            {
              title: "Office Lobby Finish",
              imageSrc: "https://img.b2bpic.net/free-photo/futuristic-store-with-abstract-concept-architecture_23-2150861962.jpg?_wi=1",
              imageAlt: "Futuristic store with abstract concept and architecture",
              href: "#contact"
            }
          ]}
        />
      </div> <div id="visualizer" data-webild-section="FloorVisualizer" data-webild-section-id="FloorVisualizer-1" data-section="visualizer" data-tone="deep">
        <FloorVisualizer onUseForQuote={handleUseForQuote} />
      </div> <div id="metrics" data-webild-section="MetricsRingPanel" data-webild-section-id="MetricsRingPanel-1" data-section="metrics">
        <MetricsRingPanel
          title="By The Numbers"
          items={[
            {
              value: "1,200+",
              label: "Projects Completed"
            },
            {
              value: "15",
              label: "Years Experience"
            },
            {
              value: "99%",
              label: "Happy Clients"
            },
            {
              value: "5-Star",
              label: "Quality Rating"
            }
          ]}
        />
      </div> <div id="testimonial" data-webild-section="TestimonialDeepCoverflow" data-webild-section-id="TestimonialDeepCoverflow-1" data-section="testimonial">
        <TestimonialDeepCoverflow
          title="What Homeowners Say"
          description="Trusted by hundreds for their floor improvement projects."
          items={[
            {
              name: "Mark D.",
              role: "Homeowner",
              quote: "The new garage floor looks professional and is incredibly durable.",
              imageSrc: "https://img.b2bpic.net/free-photo/corporate-portrait-two-business-experts-with-papers-outdoors-papers-outside-office_1262-12321.jpg?_wi=1",
              imageAlt: "Corporate portrait of two business experts with papers outdoors papers outside office."
            },
            {
              name: "Sarah P.",
              role: "Homeowner",
              quote: "Stunning results in our kitchen, easy to clean and stylish.",
              imageSrc: "https://img.b2bpic.net/free-photo/confident-happy-enthusiastic-woman-pointing-up_176420-16220.jpg?_wi=1",
              imageAlt: "Confident happy, enthusiastic woman pointing up"
            },
            {
              name: "Jason T.",
              role: "Business Owner",
              quote: "Elite Epoxy transformed our shop floor. Highly recommended.",
              imageSrc: "https://img.b2bpic.net/free-photo/cheerful-bearded-young-man-eating-breakfast-home_171337-19872.jpg?_wi=1",
              imageAlt: "Cheerful bearded young man eating breakfast at home"
            },
            {
              name: "Emily R.",
              role: "Homeowner",
              quote: "Fast, friendly, and exceptional finish quality.",
              imageSrc: "https://img.b2bpic.net/free-photo/attractive-brunette_1098-20010.jpg?_wi=1",
              imageAlt: "Attractive brunette"
            },
            {
              name: "David L.",
              role: "Contractor",
              quote: "They are the go-to team for any custom epoxy project.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-businessman-happy-expression_1194-1600.jpg?_wi=1",
              imageAlt: "young businessman happy expression"
            }
          ]}
        />
      </div> <div id="faq" data-webild-section="FaqGlyphRows" data-webild-section-id="FaqGlyphRows-1" data-section="faq">
        <FaqGlyphRows
          label="Support"
          title="Frequently Asked Questions"
          description="Answers to common concerns about our premium epoxy flooring process."
          button={{
            text: "Contact us",
            href: "#contact"
          }}
          items={[
            {
              title: "How long does installation take?",
              description: "Most installations take 2-3 days including preparation and cure time."
            },
            {
              title: "Is epoxy flooring slippery?",
              description: "We add anti-slip textures to ensure safety in all environments."
            },
            {
              title: "Can I choose my colors?",
              description: "Yes, we offer an extensive library of colors and custom flake blends."
            },
            {
              title: "How do I prepare my floor before installation?",
              description: "Simply clear vehicles and personal items from the area. Our crew manages complete concrete surface preparation, crack repair, and diamond grinding."
            },
            {
              title: "How durable is industrial epoxy flooring?",
              description: "Industrial-grade epoxy bonds chemically to concrete, resisting vehicle weight, hot tires, heavy impacts, and chemical spills far longer than standard paint."
            },
            {
              title: "How do I clean and maintain epoxy floors?",
              description: "Regular sweeping and occasional mopping with mild detergent keep the surface pristine. The non-porous finish repels moisture, oils, and chemical spills."
            }
          ]}
        />
      </div> <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
        <ContactColumnWindow
          title="Get Your Custom Quote"
          submitText="Request Quote"
          successText="Thank you. We will contact you with your quote."
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/male-painter-overalls-doing-his-work-car-shop_23-2149750009.jpg?_wi=1",
              imageAlt: "Male painter in overalls doing his work at the car shop"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/neon-robot-vacuum-cleaner_23-2151349210.jpg?_wi=1",
              imageAlt: "Neon robot vacuum cleaner"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/road-cement-sign-transportation-large_1127-2357.jpg?_wi=1",
              imageAlt: "road cement sign transportation large"
            }
          ]}
          sendingText="Sending quote request..."
          errorText="Submission failed, please try again"
          labels={{
            name: "Full Name",
            company: "Space Type (Garage/Home)",
            email: "Email Address",
            message: "Project Details & Sq Footage"
          }}
          prefillMessage={quotePrefill.text}
          prefillKey={quotePrefill.key}
        />
      </div>

      <div
        data-page-background="metallic-garage-floor"
        className="relative isolate min-h-svh bg-background"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-deep"
        >
          <Media
            src="https://img.b2bpic.net/free-photo/black-marble-texture-background_24837-650.jpg"
            alt="Black marble texture for background"
            loading="eager"
            decoding="async"
            className="size-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_18%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_70%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/45 to-deep/75" />
        </div>

        <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
          <HeroColumnGrid
            title="Durable, Stunning Epoxy Flooring Solutions"
            description="Premium Proffesional grade epoxy coatings for residential and commercial spaces. Custom finishes tailored to your style."
            primaryButton={{
              text: "Get Free Quote",
              href: "#contact"
            }}
            imageSrc="https://img.b2bpic.net/free-photo/3d-geometric-abstract-background_1048-17495.jpg"
            imageAlt="3D Geometric Abstract Background"
            introDelay={1.7}
          />
        </div>

        <div
          id="about"
          data-webild-section="AboutIntroStatement"
          data-webild-section-id="AboutIntroStatement-1"
          data-section="about"
          className="relative z-10 bg-background/72 backdrop-blur-[3px]"
        >
          <AboutIntroStatement
            label="Our Craft"
            title="Liberty Epoxy blends precision engineering with artistic design to deliver durable epoxy floors that are built to last and look extraordinary."
            button={{
              text: "Explore Finishes",
              href: "#gallery"
            }}
            imageSrc="https://img.b2bpic.net/free-photo/empty-garage-with-parking-lots-with-concrete-ceiling-flooring-pillars-marked-with-numbers_342744-1241.jpg?_wi=2"
            imageAlt="Empty garage with parking lots with concrete ceiling and flooring and pillars marked with numbers"
            className="bg-transparent"
          />
        </div>

        <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
          <GalleryProjectTrack
            title="Visualize Your New Home"
            hoverLabel="View Details"
            button={{
              text: "Get Free Quote",
              href: "#contact"
            }}
            className="bg-background/55"
            items={[
              {
                title: "Garage Transformation",
                imageSrc: "https://img.b2bpic.net/free-photo/spaces-parking-lot_1127-35.jpg?_wi=2",
                imageAlt: "Spaces in a parking lot",
                href: "#contact"
              },
              {
                title: "Modern Living Room",
                imageSrc: "https://img.b2bpic.net/free-photo/neon-robot-vacuum-cleaner_23-2151349198.jpg?_wi=2",
                imageAlt: "Neon robot vacuum cleaner",
                href: "#contact"
              },
              {
                title: "Retail Boutique Shop",
                imageSrc: "https://img.b2bpic.net/free-photo/high-angle-empty-seats-with-shadows_122409-20.jpg?_wi=2",
                imageAlt: "High angle empty seats with shadows",
                href: "#contact"
              },
              {
                title: "Commercial Warehouse",
                imageSrc: "https://img.b2bpic.net/free-photo/city-built-interior-reflection-sign_1127-2361.jpg?_wi=2",
                imageAlt: "basement playroom light reflective epoxy floor",
                href: "#contact"
              },
              {
                title: "Kitchen & Pantry",
                imageSrc: "https://img.b2bpic.net/free-photo/neon-robot-vacuum-cleaner_23-2151349273.jpg?_wi=2",
                imageAlt: "Neon robot vacuum cleaner",
                href: "#contact"
              },
              {
                title: "Office Lobby Finish",
                imageSrc: "https://img.b2bpic.net/free-photo/futuristic-store-with-abstract-concept-architecture_23-2150861962.jpg?_wi=2",
                imageAlt: "Futuristic store with abstract concept and architecture",
                href: "#contact"
              }
            ]}
          />
        </div>

        <div id="visualizer" data-webild-section="FloorVisualizer" data-webild-section-id="FloorVisualizer-1" data-section="visualizer" data-tone="deep" className="bg-transparent">
          <FloorVisualizer onUseForQuote={handleUseForQuote} className="bg-deep/75" />
        </div>

        <div id="metrics" data-webild-section="MetricsRingPanel" data-webild-section-id="MetricsRingPanel-1" data-section="metrics">
          <MetricsRingPanel
            title="By The Numbers"
            className="bg-background/50"
            items={[
              {
                value: "1,200+",
                label: "Projects Completed"
              },
              {
                value: "15",
                label: "Years Experience"
              },
              {
                value: "99%",
                label: "Happy Clients"
              },
              {
                value: "5-Star",
                label: "Quality Rating"
              }
            ]}
          />
        </div>

        <div id="testimonial" data-webild-section="TestimonialDeepCoverflow" data-webild-section-id="TestimonialDeepCoverflow-1" data-section="testimonial">
          <TestimonialDeepCoverflow
            title="What Homeowners Say"
            description="Trusted by hundreds for their floor improvement projects."
            className="bg-background/65"
            items={[
              {
                name: "Mark D.",
                role: "Homeowner",
                quote: "The new garage floor looks professional and is incredibly durable.",
                imageSrc: "https://img.b2bpic.net/free-photo/corporate-portrait-two-business-experts-with-papers-outdoors-papers-outside-office_1262-12321.jpg?_wi=2",
                imageAlt: "Corporate portrait of two business experts with papers outdoors papers outside office."
              },
              {
                name: "Sarah P.",
                role: "Homeowner",
                quote: "Stunning results in our kitchen, easy to clean and stylish.",
                imageSrc: "https://img.b2bpic.net/free-photo/confident-happy-enthusiastic-woman-pointing-up_176420-16220.jpg?_wi=2",
                imageAlt: "Confident happy, enthusiastic woman pointing up"
              },
              {
                name: "Jason T.",
                role: "Business Owner",
                quote: "Elite Epoxy transformed our shop floor. Highly recommended.",
                imageSrc: "https://img.b2bpic.net/free-photo/cheerful-bearded-young-man-eating-breakfast-home_171337-19872.jpg?_wi=2",
                imageAlt: "Cheerful bearded young man eating breakfast at home"
              },
              {
                name: "Emily R.",
                role: "Homeowner",
                quote: "Fast, friendly, and exceptional finish quality.",
                imageSrc: "https://img.b2bpic.net/free-photo/attractive-brunette_1098-20010.jpg?_wi=2",
                imageAlt: "Attractive brunette"
              },
              {
                name: "David L.",
                role: "Contractor",
                quote: "They are the go-to team for any custom epoxy project.",
                imageSrc: "https://img.b2bpic.net/free-photo/young-businessman-happy-expression_1194-1600.jpg?_wi=2",
                imageAlt: "young businessman happy expression"
              }
            ]}
          />
        </div>

        <div id="faq" data-webild-section="FaqGlyphRows" data-webild-section-id="FaqGlyphRows-1" data-section="faq">
          <FaqGlyphRows
            label="Support"
            title="Frequently Asked Questions"
            description="Answers to common concerns about our premium epoxy flooring process."
            className="bg-background/60"
            button={{
              text: "Contact us",
              href: "#contact"
            }}
            items={[
              {
                title: "How long does installation take?",
                description: "Most installations take 2-3 days including preparation and cure time."
              },
              {
                title: "Is epoxy flooring slippery?",
                description: "We add anti-slip textures to ensure safety in all environments."
              },
              {
                title: "Can I choose my colors?",
                description: "Yes, we offer an extensive library of colors and custom flake blends."
              },
              {
                title: "How do I prepare my floor before installation?",
                description: "Simply clear vehicles and personal items from the area. Our crew manages complete concrete surface preparation, crack repair, and diamond grinding."
              },
              {
                title: "How durable is industrial epoxy flooring?",
                description: "Industrial-grade epoxy bonds chemically to concrete, resisting vehicle weight, hot tires, heavy impacts, and chemical spills far longer than standard paint."
              },
              {
                title: "How do I clean and maintain epoxy floors?",
                description: "Regular sweeping and occasional mopping with mild detergent keep the surface pristine. The non-porous finish repels moisture, oils, and chemical spills."
              }
            ]}
          />
        </div>

        <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
          <ContactColumnWindow
            title="Get Your Custom Quote"
            submitText="Request Quote"
            successText="Thank you. We will contact you with your quote."
            className="bg-background/65"
            images={[
              {
                imageSrc: "https://img.b2bpic.net/free-photo/male-painter-overalls-doing-his-work-car-shop_23-2149750009.jpg?_wi=2",
                imageAlt: "Male painter in overalls doing his work at the car shop"
              },
              {
                imageSrc: "https://img.b2bpic.net/free-photo/neon-robot-vacuum-cleaner_23-2151349210.jpg?_wi=2",
                imageAlt: "Neon robot vacuum cleaner"
              },
              {
                imageSrc: "https://img.b2bpic.net/free-photo/road-cement-sign-transportation-large_1127-2357.jpg?_wi=2",
                imageAlt: "road cement sign transportation large"
              }
            ]}
            sendingText="Sending quote request..."
            errorText="Submission failed, please try again"
            labels={{
              name: "Full Name",
              company: "Space Type (Garage/Home)",
              email: "Email Address",
              message: "Project Details & Sq Footage"
            }}
            prefillMessage={quotePrefill.text}
            prefillKey={quotePrefill.key}
          />
        </div>
      </div>
    </>
  );
}
