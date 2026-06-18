import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  mobileHeroContent,
  mobileHeroImages,
} from "../../../data/landing/constants";

// Five fixed visual slots, left to right: outerLeft, midLeft, center, midRight, outerRight.
// xPercent is relative to each card's own width, so the layout scales fluidly
// across any mobile viewport without pixel math.
const SLOTS = [
  { xPercent: -125, scale: 0.55, zIndex: 10, opacity: 0.7 },
  { xPercent: -68, scale: 0.78, zIndex: 30, opacity: 0.9 },
  { xPercent: 0, scale: 1, zIndex: 50, opacity: 1 },
  { xPercent: 68, scale: 0.78, zIndex: 30, opacity: 0.9 },
  { xPercent: 125, scale: 0.55, zIndex: 10, opacity: 0.7 },
];

const TRANSITION_DURATION = 1;
const HOLD_DURATION = 1;
const EASE = "power2.inOut";

function slotIndexFor(cardIndex, step) {
  return ((cardIndex - step) % SLOTS.length + SLOTS.length) % SLOTS.length;
}

function AnimatedImageStack() {
  const cardRefs = useRef([]);
  const stepRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    const cards = cardRefs.current;

    cards.forEach((card, i) => {
      const slot = SLOTS[slotIndexFor(i, 0)];
      gsap.set(card, {
        xPercent: slot.xPercent,
        scale: slot.scale,
        opacity: slot.opacity,
        zIndex: slot.zIndex,
      });
    });

    const advance = () => {
      stepRef.current = (stepRef.current + 1) % SLOTS.length;
      const step = stepRef.current;

      cards.forEach((card, i) => {
        const slot = SLOTS[slotIndexFor(i, step)];
        gsap.to(card, {
          xPercent: slot.xPercent,
          scale: slot.scale,
          opacity: slot.opacity,
          zIndex: slot.zIndex,
          duration: TRANSITION_DURATION,
          ease: EASE,
        });
      });

      timerRef.current = gsap.delayedCall(TRANSITION_DURATION + HOLD_DURATION, advance);
    };

    timerRef.current = gsap.delayedCall(TRANSITION_DURATION + HOLD_DURATION, advance);

    return () => {
      timerRef.current?.kill();
      gsap.killTweensOf(cards);
    };
  }, []);

  return (
    <div className="relative w-full mx-auto aspect-[5/4] overflow-hidden min-h-[400px]">
      {mobileHeroImages.map((img, i) => (
        <div
          key={img.id}
          ref={(el) => (cardRefs.current[i] = el)}
          className="absolute top-0 left-[20%] w-[60%] h-[85%] rounded-xl overflow-hidden shadow-2xl shadow-black/30 border border-white/50"
          style={{ willChange: "transform, opacity" }}
        >
          {img.image ? (
            <img
              src={img.image}
              alt=""
              className="w-full h-full object-fill"
              aria-hidden="true"
            />
          ) : (
            <div className="w-full h-full bg-[#F5F8FF]" />
          )}
        </div>
      ))}
    </div>
  );
}


function Headline() {
  const { titleLine1, highlightedText, titleLine2 } = mobileHeroContent;

  return (
    <h1 className="text-3xl md:text-4xl 2xl:text-5xl text-center text-[#111827] tracking-tight font-medium leading-tight px-6 mt-10 mb-6 heading-font ">
      {titleLine1} <span className="text-[#126FE7] heading-font italic">{highlightedText}</span>
      <br />
      {titleLine2}
    </h1>
  );
}

function Description() {
  return (
    <p className="text-center text-[#64748B] text-sm leading-relaxed px-6 mt-7 max-w-sm mx-auto">
      {mobileHeroContent.description}
    </p>
  );
}

export default function MobileHero({ className = "", ...rest }) {
  return (
    <section {...rest} className={`bg-white pt-2 pb-10 ${className}`}>
      <Headline />
      <AnimatedImageStack />
      <Description />
    </section>
  );
}
