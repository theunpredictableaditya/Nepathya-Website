import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import "./AnimatedText.scss"

gsap.registerPlugin(SplitText);

const AnimatedText = ({ children }) => {
  const textRef = useRef(null);
  const splitRef = useRef(null);

  useLayoutEffect(() => {
    const split = SplitText.create(textRef.current, {
      type: "chars",
    });

    splitRef.current = split;

    gsap.set(split.chars, {
      display: "inline-block",
      transformOrigin: "50% 50%",
      transformPerspective: 600,
      backfaceVisibility: "hidden",
    });

    return () => {
      split.revert();
      splitRef.current = null;
    };
  }, [children]);

  const handleMouseEnter = () => {
    const chars = splitRef.current?.chars;

    if (!chars) return;

    gsap.killTweensOf(chars);

    gsap.fromTo(
      chars,
      { rotationX: 0 },
      {
        rotationX: 360,
        duration: 0.45,
        stagger: 0.025,
        ease: "power2.inOut",
        overwrite: true,
      }
    );
  };

  return (
    <span
      ref={textRef}
      className="animated-text"
      onMouseEnter={handleMouseEnter}
      aria-label={children}
    >
      {children}
    </span>
  );
};

export default AnimatedText;
