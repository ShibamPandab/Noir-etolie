import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [hoveredEl, setHoveredEl] = useState(null);
  const [cursorType, setCursorType] = useState("default");
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener("mousemove", moveCursor);
    document.documentElement.classList.add("custom-cursor-active");

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [cursorX, cursorY]);

  useEffect(() => {
    const handleMouseOver = (e) => {
      const target = e.target.closest("a, button, [role='button'], .cursor-pointer, input, select");
      if (target) {
        setHoveredEl(target);
        
        // Custom cursor types depending on hover elements
        if (target.closest(".drag-carousel")) {
          setCursorType("drag");
        } else if (target.closest(".zoom-view") || target.closest(".quick-view-btn")) {
          setCursorType("view");
        } else {
          setCursorType("hover");
        }
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target.closest("a, button, [role='button'], .cursor-pointer, input, select");
      if (target) {
        setHoveredEl(null);
        setCursorType("default");
      }
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  const size = cursorType === "hover" ? 48 : cursorType === "drag" ? 64 : cursorType === "view" ? 64 : 12;
  const isLarge = cursorType !== "default";

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-9999">
      {/* Outer Glow Cursor */}
      <motion.div
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: size,
          height: size,
          backgroundColor: isLarge ? "rgba(214, 175, 55, 0.08)" : "rgba(214, 175, 55, 0)",
          border: isLarge ? "1px solid rgba(214, 175, 55, 0.6)" : "1px solid rgba(214, 175, 55, 0.3)",
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.2 }}
        className="rounded-full flex items-center justify-center text-center overflow-hidden"
      >
        {cursorType === "drag" && (
          <span className="text-[10px] uppercase font-sans tracking-widest text-[#D4AF37] font-semibold">
            Drag
          </span>
        )}
        {cursorType === "view" && (
          <span className="text-[10px] uppercase font-sans tracking-widest text-[#D4AF37] font-semibold">
            View
          </span>
        )}
      </motion.div>

      {/* Inner Dot Cursor */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isLarge ? 0.3 : 1,
        }}
        className="w-2 h-2 bg-[#D4AF37] rounded-full fixed top-0 left-0"
      />
    </div>
  );
}
