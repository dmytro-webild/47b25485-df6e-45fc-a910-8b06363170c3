"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardOne from '@/components/sections/product/ProductCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="largeSmall"
        background="fluid"
        cardStyle="subtle-shadow"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Gallery",
          id: "gallery",
        },
        {
          name: "Amenities",
          id: "amenities",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="VOTRE Hotel"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      background={{
        variant: "plain",
      }}
      title="VOTRE Hotel"
      description="Modern 4-Star Stay in Ghazir near Jounieh"
      testimonials={[
        {
          name: "Sarah L.",
          handle: "@sarahl",
          testimonial: "An incredible stay! The service was impeccable.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-wearing-pajamas-while-sitting-bed_273609-13211.jpg",
        },
        {
          name: "Mark D.",
          handle: "@markd",
          testimonial: "Perfect location near Jounieh, very quiet.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-happy-christian-man-church_23-2149344160.jpg",
        },
        {
          name: "Elena R.",
          handle: "@elenar",
          testimonial: "Rooms are modern and spotlessly clean.",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-drinking-iced-coffee_23-2149624074.jpg",
        },
        {
          name: "John K.",
          handle: "@johnk",
          testimonial: "Best value for a 4-star experience in Ghazir.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-waitress-standing-with-cup-coffee_107420-12306.jpg",
        },
        {
          name: "Amira H.",
          handle: "@amirah",
          testimonial: "The staff made our family stay very easy.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-executives-shaking-hands-near-lift_107420-65783.jpg",
        },
      ]}
      buttons={[
        {
          text: "Call Now",
          href: "tel:+96100000000",
        },
        {
          text: "WhatsApp",
          href: "https://wa.me/96100000000",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CWKpwCC5oe3ZUkWcPTAnkk9B9m/uploaded-1776506367061-p7ze3nb4.jpg?_wi=1"
      imageAlt="Hotel Exterior"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-person-playing-soccer_1048-17586.jpg",
          alt: "Guest 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-person-holding-heart-valentines_1048-17895.jpg",
          alt: "Guest 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-person-presenting-new-year-2023_1048-17599.jpg",
          alt: "Guest 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-person-delivering-parcel-with-van_1048-17790.jpg",
          alt: "Guest 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-person-holding-out-empty-hand_1048-17824.jpg",
          alt: "Guest 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "4-Star Comfort",
        },
        {
          type: "text",
          text: "24/7 Concierge",
        },
        {
          type: "text",
          text: "Free Parking",
        },
        {
          type: "text",
          text: "Coastal View",
        },
        {
          type: "text",
          text: "Modern Design",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Experience Comfort"
      description="Discover clean modern rooms, a convenient location in Ghazir, and a truly comfortable stay for both business and leisure travelers."
      metrics={[
        {
          value: "4-Star",
          title: "Rating",
        },
        {
          value: "24/7",
          title: "Service",
        },
        {
          value: "Free",
          title: "Parking",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CWKpwCC5oe3ZUkWcPTAnkk9B9m/uploaded-1776506367061-bxd7v3h9.jpg?_wi=1"
      imageAlt="Modern Room Interior"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "Hotel Exterior",
          price: "",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CWKpwCC5oe3ZUkWcPTAnkk9B9m/uploaded-1776506367061-p7ze3nb4.jpg?_wi=2",
          imageAlt: "Hotel Exterior",
        },
        {
          id: "2",
          name: "View & Surroundings",
          price: "",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CWKpwCC5oe3ZUkWcPTAnkk9B9m/uploaded-1776506367061-v72db785.jpg?_wi=1",
          imageAlt: "Scenic View",
        },
        {
          id: "3",
          name: "Rooms",
          price: "",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CWKpwCC5oe3ZUkWcPTAnkk9B9m/uploaded-1776506367061-bxd7v3h9.jpg?_wi=2",
          imageAlt: "Bedroom",
        },
        {
          id: "4",
          name: "Bathrooms",
          price: "",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CWKpwCC5oe3ZUkWcPTAnkk9B9m/uploaded-1776506367061-b4oc8ftr.jpg",
          imageAlt: "Bathroom Interior",
        },
        {
          id: "5",
          name: "Dining",
          price: "",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CWKpwCC5oe3ZUkWcPTAnkk9B9m/uploaded-1776506367061-xbnicyg1.jpg",
          imageAlt: "Breakfast Spread",
        },
      ]}
      title="Our Hotel"
      description="Explore our space through these images."
    />
  </div>

  <div id="amenities" data-section="amenities">
      <FeatureCardSix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Services & Desk",
          description: "24-hour front desk, concierge, laundry service, baggage storage, elevator, and wake-up calls.",
          imageSrc: "http://img.b2bpic.net/free-photo/receptionist-handing-passport-key-room-access_482257-99062.jpg",
        },
        {
          title: "Food & Drink",
          description: "Onsite restaurant and bar, room service, daily breakfast buffet.",
          imageSrc: "http://img.b2bpic.net/free-photo/wide-selection-apetizers-including-olive-cheese-salad-varieties_114579-1543.jpg",
        },
        {
          title: "Parking & Transport",
          description: "Free, self, and valet parking available. Airport shuttle and car rentals onsite.",
          imageSrc: "http://img.b2bpic.net/free-photo/lights-night-city_23-2148139600.jpg",
        },
        {
          title: "General Comfort",
          description: "Wi-Fi, AC, and daily housekeeping.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-romantic-breakfast-bed-arrangement_23-2150956538.jpg",
        },
        {
          title: "Accessibility & Kids",
          description: "Wheelchair accessible facilities and babysitting services.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-wheelchair-elevator-modern-office-building_23-2152019729.jpg",
        },
        {
          title: "Sustainability",
          description: "Energy-efficient and water-saving systems, recycling programs, refillable toiletries.",
          imageSrc: "http://img.b2bpic.net/free-photo/indoor-design-luxury-resort_23-2150497281.jpg",
        },
      ]}
      title="Amenities"
      description="Everything you need for a comfortable stay."
    />
  </div>

  <div id="location" data-section="location">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "loc1",
          title: "Where are you located?",
          content: "We are centrally located in Ghazir, within easy reach of Jounieh and main transport links.",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CWKpwCC5oe3ZUkWcPTAnkk9B9m/uploaded-1776506367061-v72db785.jpg?_wi=2"
      imageAlt="Location View"
      mediaAnimation="slide-up"
      title="Location"
      description="Located in Ghazir near Jounieh, close to the beach and main road."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contact Us"
      title="Get in touch"
      description="Reach out for bookings or inquiries."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Gallery",
              href: "#gallery",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="VOTRE Hotel"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
