import React, { useRef, useEffect } from "react";
import gsap from "gsap";

const FONT_WEIGHTS = {
  subtitle: { min: 100, max: 400, default: 100 },
  title: { min: 400, max: 900, default: 400 },
};

const animateLetter = (letter, weight, duration = 0.25) => {
  return gsap.to(letter, {
    duration,
    ease: "power2.out",
    fontVariationSettings: `"wght" ${weight}`,
  });
};

const handleMouseMove = (e, container, letters, min, max) => {
  const { left } = container.getBoundingClientRect();
  const mouseX = e.clientX - left;

  letters.forEach((letter) => {
    const { left: l, width: w } = letter.getBoundingClientRect();
    const distance = Math.abs(mouseX - (l - left + w / 2));
    const intensity = Math.exp(-(distance ** 2) / 2000);

    animateLetter(letter, min + (max - min) * intensity);
  });
};

const renderText = (text, className, baseWeight = 400) => {
  return [...text].map((char, i) => (
    <span
      key={i}
      className={className}
      style={{ fontVariationSettings: `'wght' ${baseWeight}` }}
    >
      {char === " " ? "\u00A0" : char}
    </span>
  ));
};

const setupTextHover = (container, type) => {
  if (!container) return;
  const letters = container.querySelectorAll("span");
  const { min, max, default: base } = FONT_WEIGHTS[type];

  // Handle mousemove to animate the letters
  container.addEventListener("mousemove", (e) =>
    handleMouseMove(e, container, letters, min, max)
  );

  // Reset letters when the mouse leaves the container
  container.addEventListener("mouseleave", () => {
    letters.forEach((letter) => {
      gsap.to(letter, {
        duration: 0.25,
        ease: "power2.out",
        fontVariationSettings: `'wght' ${base}`, // Reset the letter weight to default
      });
    });
  });

  // Initialize all letters to their default weight
  letters.forEach((letter) => {
    gsap.set(letter, { fontVariationSettings: `'wght' ${base}` });
  });
};

const Welcome = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    if (titleRef.current) {
      setupTextHover(titleRef.current, "title");
    }
    if (subtitleRef.current) {
      setupTextHover(subtitleRef.current, "subtitle");
    }
  }, []);

  return (
    <section id="welcome">
      <p ref={subtitleRef}>
        {renderText(
          "Hey I'm Izzeldeen! Welcome To My",
          "text-3xl f font-georama",
          100
        )}
      </p>
      <h1 ref={titleRef} className="mt-7">
        {renderText("Portfolio", "text-9xl italic font-georama")}
      </h1>

      <div className="small-screen">
        <p>This Portfolio Is Designed For Desktop/Tablet Screens Only.</p>
      </div>
    </section>
  );
};

export default Welcome;
