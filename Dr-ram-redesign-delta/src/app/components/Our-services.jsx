import { useMotionValue, motion, useSpring, useTransform } from "framer-motion";
import React, { useRef } from "react";
import { FiArrowRight } from "react-icons/fi"
const case1 = "/assets/images/case1.webp";
const case2 = "/assets/images/case2.webp";
const case3 = "/assets/images/case3.webp";
const case4 = "/assets/images/podcast1.webp";
const case5 = "/assets/images/podcast2.webp";

export default function OurServices (){
  return (
    <section className="bg-gray- w-[100vw] pl-8 pr-4 mt-5">
      <h1 className="text-4xl text-center uppercase text-primary mb-2">how i help ?</h1>
      <p className="text-black text-xl text-center mb-12">Have a look at the services that I can offer you. Contact me for more enquiries.</p>
      <div className="w-[100vw]">
        <Link
          heading="Pharmacotherapy"
          subheading="Learn what we do here"
          imgSrc={case1}
          href="#"
        />
        <Link
          heading="Psychotherapy"
          subheading="We work with great people"
          imgSrc={case2}
          href="#"
        />
        <Link
          heading="Psychoeducation"
          subheading="Our work speaks for itself"
          imgSrc={case3}
          href="#"
        />
        <Link
          heading="Electroencephalogram"
          subheading="We want cool people"
          imgSrc={case4}
          href="#"
        />
        <Link
          heading="Electroconvulsive therapy"
          subheading="Incase you're bored"
          imgSrc={case5}
          href="#"
        />
      </div>
    </section>
  );
};

const Link = ({ heading, imgSrc, subheading, href }) => {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const top = useTransform(mouseYSpring, [0.5, -0.5], ["40%", "60%"]);
  const left = useTransform(mouseXSpring, [0.5, -0.5], ["60%", "70%"]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  return (
    <motion.a
      href={href}
      ref={ref}
      onMouseMove={handleMouseMove}
      initial="initial"
      whileHover="whileHover"
      className="group relative flex items-center justify-between border-b-2  py-4 transition-colors duration-500 md:py-8"
    >
      <div>
        <motion.span
          variants={{
            initial: { x: 0 },
            whileHover: { x: -16 },
          }}
          transition={{
            type: "spring",
            staggerChildren: 0.075,
            delayChildren: 0.25,
          }}
          className="relative z-10 block text-4xl font-bold text-neutral-500 transition-colors duration-500  md:text-6xl"
        >
          {heading.split("").map((l, i) => (
            <motion.span
              variants={{
                initial: { x: 0 },
                whileHover: { x: 16 },
              }}
              transition={{ type: "spring" }}
              className="inline-block"
              key={i}
            >
              {l}
            </motion.span>
          ))}
        </motion.span>
        <span className="relative z-10 mt-2 block text-base text-neutral-500 transition-colors duration-500 ">
          {subheading}
        </span>
      </div>

      <motion.img
        style={{
          top,
          left,
          translateX: "-50%",
          translateY: "-50%",
        }}
        variants={{
          initial: { scale: 0, rotate: "-12.5deg" },
          whileHover: { scale: 1, rotate: "12.5deg" },
        }}
        transition={{ type: "spring" }}
        src={imgSrc}
        className="absolute z-0 h-28 w-36 rounded-lg object-cover md:h-48 md:w-64"
        alt={`Image representing a link for ${heading}`}
      />

      <motion.div
        variants={{
          initial: {
            x: "-45%",
            opacity: 1,
          },
          whileHover: {
            x: "-5%",
            opacity: 1,
          },
        }}
        transition={{ type: "spring" }}
        className="relative z-10 p-4"
      >
        <FiArrowRight className="text-5xl text-black" />
      </motion.div>
    </motion.a>
  );
};