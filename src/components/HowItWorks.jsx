import React, { useRef, useEffect } from "react";
import { chipImg, frameImg, frameVideo } from "../utils";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { animateWithGsap } from "../utils/animations";

const HowItWorks = () => {
  const videoRef = useRef(null);
  const frameRef = useRef(null);
  const chipRef = useRef(null);
  const fadeRefs = useRef([]);

  // GSAP animations
  useGSAP(() => {
    // Chip animation
    gsap.from(chipRef.current, {
      scrollTrigger: { trigger: chipRef.current, start: "20% bottom" },
      opacity: 0,
      scale: 1,
      duration: 2,
      ease: "power2.inOut",
    });

    // Fade-in text animation
    fadeRefs.current.forEach((el) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: "80% bottom" },
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power2.inOut",
      });
    });
  }, []);

  // Video play/pause on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (videoRef.current) {
          if (entry.isIntersecting) {
            videoRef.current.play();
          } else {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
          }
        }
      },
      { threshold: 0.5 } // video plays when 50% visible
    );

    if (frameRef.current) observer.observe(frameRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="common-padding bg-black text-gray-300">
      <div className="screen-max-width">

        {/* Chip */}
        <div ref={chipRef} className="flex-center w-full my-20">
          <img src={chipImg} alt="A17 Pro chip illustration" width={180} height={180} />
        </div>

        {/* Title */}
        <div className="flex flex-col items-center">
          <h2 className="hiw-title">
            A17 Pro chip.
            <br /> A monster win for gaming.
          </h2>

          <p className="hiw-subtitle">
            It's here. The biggest redesign in the history of Apple GPUs.
          </p>
        </div>

        {/* Video inside frame */}
        <div className="mt-10 md:mt-20 mb-14 flex justify-center relative" ref={frameRef}>
          {/* Frame image on top */}
          <img
            src={frameImg}
            alt="iPhone frame"
            className="relative z-10 w-[500px] max-w-full"
          />

          {/* Video behind frame */}
          <video
            ref={videoRef}
            className="absolute top-0 left-0 w-full h-full object-cover z-0 pointer-events-none"
            playsInline
            muted
            preload="none"
          >
            <source src={frameVideo} type="video/mp4" />
          </video>
        </div>

        <p className="text-gray-300 font-semibold text-center mt-3">Honkai: Star Rail</p>

        {/* Text descriptions */}
        <div className="hiw-text-container flex flex-wrap justify-center mt-10 gap-10">
          <div className="flex flex-col max-w-md" ref={(el) => fadeRefs.current.push(el)}>
            <p className="hiw-text">
              A17 Pro is an entirely new class of iPhone chip that delivers our{' '}
              <span className="text-white font-semibold">best graphic performance by far</span>.
            </p>
            <p className="hiw-text mt-3">
              Mobile{' '}
              <span className="text-white font-semibold">games will look and feel so immersive</span>,
              with incredibly detailed environments and characters.
            </p>
          </div>

          <div className="flex flex-col items-center" ref={(el) => fadeRefs.current.push(el)}>
            <p className="hiw-text">New</p>
            <p className="hiw-bigtext text-white font-bold">Pro-class GPU</p>
            <p className="hiw-text">with 6 cores</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
