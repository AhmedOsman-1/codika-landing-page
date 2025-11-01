"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import SectionHeader from "../reusuable-component/Header";
import TestimonialCard from "../reusuable-component/TestimonialCard";
import { testimonials } from "../testimonial";

const Testimonials = () => {
  const marqueeRef = useRef();
  const tweenRef = useRef(); // store GSAP marquee tween
  const cardRefs = useRef([]); // store individual card refs

  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;

    const totalWidth = el.scrollWidth / 2;

    // Marquee tween
    tweenRef.current = gsap.to(el, {
      x: -totalWidth,
      duration: 30,
      ease: "linear",
      repeat: -1,
    });

    return () => tweenRef.current?.kill();
  }, []);

  // Handle hover scale
  const handleMouseEnter = (index) => {
    // Pause marquee
    tweenRef.current?.pause();

    // Scale hovered card
    gsap.to(cardRefs.current[index], {
      scale: 1.05,
      duration: 0.3,
      ease: "power2.out",
    });

    // Dim other cards
    cardRefs.current.forEach((card, i) => {
      if (i !== index) {
        gsap.to(card, { scale: 0.95, opacity: 0.6, duration: 0.3 });
      }
    });
  };

  const handleMouseLeave = (index) => {
    // Resume marquee
    tweenRef.current?.resume();

    // Reset all cards
    cardRefs.current.forEach((card) => {
      gsap.to(card, { scale: 1, opacity: 1, duration: 0.3 });
    });
  };

  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="px-6 sm:px-[105px] pt-[96px] w-full min-h-screen overflow-hidden">
      {/* Section Header */}
      <SectionHeader
        tag="Avis clients"
        title="Des résultats <br/>"
        highlight="payants"
        afterText=""
        align="center"
      />

      {/* Marquee Container with fade + hover pause */}
      <div
        className="mt-16 relative overflow-hidden"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskRepeat: "no-repeat",
          WebkitMaskSize: "100% 100%",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          maskRepeat: "no-repeat",
          maskSize: "100% 100%",
        }}
      >
        <div ref={marqueeRef} className="flex gap-4 sm:gap-6 md:gap-8 w-max">
          {duplicatedTestimonials.map((t, i) => (
            <div
              key={i}
              ref={(el) => (cardRefs.current[i] = el)}
              onMouseEnter={() => handleMouseEnter(i)}
              onMouseLeave={() => handleMouseLeave(i)}
            >
              <TestimonialCard {...t} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
