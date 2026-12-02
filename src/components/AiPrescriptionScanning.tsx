"use client";

import { useEffect, useRef } from "react";

export default function AiPrescriptionScanning({
  onOpenModal,
}: {
  onOpenModal?: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.location.hash !== "#ai-prescription-scanning") return;

    const alignSection = () => {
      const el = sectionRef.current;
      if (!el) return;
      const navbarOffset = window.innerWidth >= 768 ? 96 : 84;
      const rect = el.getBoundingClientRect();
      if (rect.top < navbarOffset - 4 || rect.top > window.innerHeight * 0.5) {
        window.scrollTo({
          top: Math.max(0, window.scrollY + rect.top - navbarOffset),
          behavior: "instant",
        });
      }
    };

    const rafId = window.requestAnimationFrame(alignSection);
    const timerId = window.setTimeout(alignSection, 250);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ai-prescription-scanning"
      aria-labelledby="ai-prescription-scanning-heading"
      className="scroll-mt-[84px] md:scroll-mt-[96px] py-[48px] md:py-[72px] bg-[#FAFAFA] border-t border-[#e8f0ea] flex justify-center"
    >
      <div className="container-1280 w-full px-4">
        <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-12">
          {/* Left on desktop, top on mobile: Copy + CTA */}
          <div className="w-full lg:w-[44%]">
            <h2
              id="ai-prescription-scanning-heading"
              className="font-['Hedvig_Letters_Serif'] font-normal leading-[1.25] tracking-[0.12px] text-[#101828] mb-[16px] md:mb-[20px]"
              style={{ fontSize: "clamp(24px, 3.6vw, 40px)", wordBreak: "break-word" }}
            >
              Scan paper prescriptions with AyuPlus AI
            </h2>

            <p
              className="font-['Inter'] font-normal leading-[1.7] tracking-[0.07px] text-[#4A5565] mb-[28px]"
              style={{ fontSize: "clamp(15px, 1.8vw, 18px)" }}
            >
              Upload a photo of a paper prescription. Review the extracted clinical notes, medicines and treatment details before saving them as a digital record.
            </p>

            <button
              type="button"
              onClick={onOpenModal}
              className="w-full sm:w-auto border-2 border-[#5A9A04] text-[#5A9A04] bg-transparent font-['Inter'] font-medium text-[15px] md:text-[18px] leading-[28px] tracking-[-0.44px] px-[24px] py-[12px] md:px-[28px] md:py-[14px] rounded-[8px] cursor-pointer hover:bg-[#5A9A04] hover:text-white transition-all duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A63E] focus-visible:ring-offset-2"
            >
              Book Free Demo
            </button>
          </div>

          {/* Right on desktop, bottom on mobile: 16:9 Video Player */}
          <div className="w-full lg:w-[56%]">
            <div
              className="ai-scan-video-card dashboard-shadow"
              style={{
                border: "1px solid #c8e6d0",
                borderRadius: "20px",
                padding: "20px",
                background: "#f7faf8",
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#00A63E]/10 text-[#00A63E] flex-shrink-0"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5.14v14l11-7-11-7z" />
                  </svg>
                </span>
                <p
                  id="ai-prescription-video-label"
                  className="font-['Inter'] font-semibold text-[13px] md:text-[14px] tracking-[0.02em] text-[#003d1a]"
                >
                  Watch the 29-second demo
                </p>
              </div>

              <div
                className="relative w-full aspect-video overflow-hidden"
                style={{
                  borderRadius: "14px",
                  border: "1px solid #e8f0ea",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  background: "#000",
                }}
              >
                <video
                  controls
                  playsInline
                  preload="none"
                  poster="/images/ai-prescription-scanning-poster.jpg"
                  aria-labelledby="ai-prescription-video-label"
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A63E]"
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "block",
                    objectFit: "cover",
                  }}
                >
                  <source src="/videos/ai-prescription-scanning-demo.mp4" type="video/mp4" />
                  Your browser does not support HTML5 video playback.
                </video>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 480px) {
          .ai-scan-video-card {
            padding: 12px !important;
            border-radius: 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
