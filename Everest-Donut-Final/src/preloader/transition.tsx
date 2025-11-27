// components/TransitionOverlay.tsx
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const overlayVariants = {
  hidden: { y: "100%" },  // Starts off-screen at the bottom
  visible: { y: 0 },      // Slides up to cover the screen
  exit: { y: "-100%" },   // Exits by sliding off the top
};

const TransitionOverlay = () => {
  const [isActive, setIsActive] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // When the route changes, activate the overlay
    setIsActive(true);

    // Remove the overlay after the animation is done (adjust timing as needed)
    const timer = setTimeout(() => {
      setIsActive(false);
    }, 1000); // 1 second total (you can tweak this)

    return () => clearTimeout(timer);
  }, [location]);

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.5 }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "#3498db", // Change to your desired color
            zIndex: 9999,
          }}
        />
      )}
    </AnimatePresence>
  );
};

export default TransitionOverlay;
