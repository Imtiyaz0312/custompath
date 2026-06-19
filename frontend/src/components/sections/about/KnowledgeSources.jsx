import { useEffect, useRef } from 'react'
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { knowledgeSourcesData } from "../../../data/about/constants";
import useIsMobile from "../../../lib/useIsMobile"; // Make sure the path is correct

gsap.registerPlugin(ScrollTrigger);

function BookCover({ book }) {
  return (
    <div className="flex flex-col items-center w-full">
      {/* 
        Notice: The CSS transition is kept safely inside here. 
        GSAP will animate the parent, preventing frame skips! 
      */}
      <div className="w-full rounded-md overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.12)] border border-[#E5E7EB] transition-transform duration-300 ease-out hover:-translate-y-1.5 will-change-transform">
        {book.cover ? (
          <img
            src={book.cover}
            alt={`${book.title} by ${book.author}`}
            className="w-full h-auto object-fill aspect-[2/3]"
          />
        ) : (
          <div className="w-full aspect-[2/3] bg-[#F5F8FF] flex items-center justify-center p-3 text-center">
            <span className="text-[#111827] text-xs font-semibold">{book.title}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function KnowledgeSources() {
  const { heading, eyebrow, description, books } = knowledgeSourcesData;
  const sectionRef = useRef(null);
  const isMobile = useIsMobile(640);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Text Reveal Animation
      gsap.from(".gsap-text", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        force3D: true,
      });

      // 2. Books Cascade Animation
      gsap.from(".gsap-book", {
        scrollTrigger: {
          trigger: ".gsap-books-container",
          start: "top 75%",
        },
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: isMobile ? 0.1 : 0.15, // Faster stagger on mobile
        ease: "back.out(1.2)", // Subtle bounce to snap into place
        force3D: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile]); // Re-run animation logic if breakpoint changes

  return (
    <section ref={sectionRef} className="py-24 px-4 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto text-center mb-14">
        <span className="gsap-text text-[#64748B] text-xs uppercase tracking-wider block mb-5">
          {eyebrow}
        </span>
        <h2 className="gsap-text text-3xl md:text-4xl text-[#111827] leading-tight mb-3">
          {heading}
        </h2>
        <p className="gsap-text text-[#374151] text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
          {description}
        </p>
      </div>

      {/* Desktop / tablet — single row of 5 */}
      <div className="gsap-books-container hidden sm:flex justify-center items-end gap-2 md:gap-8 lg:gap-16 w-full max-w-6xl mx-auto">
        {books.map((book, index) => {
          const isOuter = index === 0 || index === books.length - 1;
          const isInner = index === 1 || index === books.length - 2;

          let positionClass = "mb-0"; 
          if (isOuter) {
            positionClass = "mb-6 md:mb-12"; 
          } else if (isInner) {
            positionClass = "mb-3 md:mb-6"; 
          }

          return (
            <div
              key={book.id}
              className={`gsap-book flex-1 w-full max-w-[140px] md:max-w-[170px] lg:max-w-[180px] ${positionClass}`}
            >
              <BookCover book={book} />
            </div>
          );
        })}
      </div>

      {/* Mobile — 3 then 2 */}
      <div className="gsap-books-container sm:hidden">
        <div className="grid grid-cols-3 gap-4 max-w-[380px] mx-auto px-2">
          {books.slice(0, 3).map((book) => (
            <div key={book.id} className="gsap-book w-full">
              <BookCover book={book} />
            </div>
          ))}
        </div>
        
        <div className="flex justify-center gap-4 max-w-[380px] mx-auto mt-4 px-2">
          {books.slice(3, 5).map((book) => (
            <div key={book.id} className="gsap-book w-[30%]">
              <BookCover book={book} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}