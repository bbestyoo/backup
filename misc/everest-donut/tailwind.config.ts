import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#EDCDDC",
        foreground: "var(--foreground)",
        title: "#F53692",
        subtitle: "#894131",
        button: "#F59236",
      },
      animation: {
          upsvg: "upsvg 3s infinite  ease-in-out",
          svg: "svg 3s infinite  ease-in-out",
          spinPause: " spinPause 5s infinite ease-in-out",
          "spin-slow": "spin 15s linear infinite",
          spinCustom: "spinCustom 3s ease-in-out infinite",
          spinCustom2: "spinCustom2 3s ease-in-out infinite",
          bounce: "bounce 1s infinite",
          "bounce-spin": "bounceSpin 4s infinite ease-in-out",
          "scale-anim": "scaleAnim 4s infinite  ease-in-out",
          fadeInOut: "fadeInOut 5s infinite",
          fadeInOut2: "fadeInOut2 5s infinite",
          fadeInOut3: "fadeInOut3 5s infinite",
          'change-background': 'changeBackgroundColor 5s linear infinite',

      },

      keyframes: {
        upsvg: {
          '0%,40%,100%': {
            transform: "translateY(0px) translateX(0)", fill: "black"
          },
          '50%': {
            transform: "translateY(-8px) translateX(0)", fill: "url(#gradient)" 
          },
        },
        svg: {
          '0%,40%,100%': {
             fill: "black"
          },
          '50%': {
             stroke: "black",fill: "url(#gradient)" 
          },

        },
        changeBackgroundColor: {
          '0%': { backgroundColor: '#947F70' }, /* Red */
          '10%': { backgroundColor: '#947F70' }, /* Green */
          '39%': { backgroundColor: '#947F70' }, /* Green */
          '49%': { backgroundColor: '#E4DFD8' }, /* Blue */
          '69%': { backgroundColor: '#E4DFD8' }, /* Blue */
          '79%': { backgroundColor: '#FE91A0' }, /* Back to Red */
          '99%': { backgroundColor: '#FE91A0' }, /* Back to Red */
          '100%': { backgroundColor: '#FE91A0' }, /* Back to Red */
        },
        
        fadeInOut3: {
          "0%, 100%": { opacity: "1" }, // Start and end at 0 opacity
          "15%": { opacity: "0" }, // Start and end at 0 opacity
          "25%": { opacity: "0" }, // Stay fully visible for a moment
          "50%": { opacity: "0" }, // Hold full opacity for 1 second
          "60%": { opacity: "0" }, // Fade out smoothly
          "90%": { opacity: "1" }, // Fade out smoothly
        },
        fadeInOut2: {
          "0%": { opacity: "0" }, // Start and end at 0 opacity
          "15%": { opacity: "0" }, // Start and end at 0 opacity
          "25%": { opacity: "0" }, // Stay fully visible for a moment
          "69.5%": { opacity: "1" }, // Hold full opacity for 1 second
          "70%": { opacity: "1" }, // Hold full opacity for 1 second
          "75%": { opacity: "0" }, // Hold full opacity for 1 second
          "100%": { opacity: "0" }
        },
        fadeInOut: {
          "0%, 100%": { opacity: "0" }, // Start and end at 0 opacity
          "15%": { opacity: "1" }, // Start and end at 0 opacity
          "25%": { opacity: "1" }, // Stay fully visible for a moment
          "40%": { opacity: "1" }, // Stay fully visible for a moment
          "45%": { opacity: "0" }, // Fade out smoothly
          "80%": { opacity: "0" }, // Fade out smoothly
        },
        spinPause: {
          "0%": { 
            transform: "rotate(-120deg)", 
            backgroundColor: "#813220", 
            animationTimingFunction: "linear"
          },
          "10%": { 
            transform: "rotate(0deg)", 
            backgroundColor: "#813220", 
            animationTimingFunction: "linear"
          },
          "39%": { 
            transform: "rotate(0deg)", 
            backgroundColor: "#813220", 
            animationTimingFunction: "linear"
          },
          "49%": { 
            transform: "rotate(120deg)", 
            backgroundColor: "#69584A", 
            animationTimingFunction: "linear"
          },
          "69%": { 
            transform: "rotate(120deg)", 
            backgroundColor: "#69584A", 
            animationTimingFunction: "linear"
          },
          "79%": { 
            transform: "rotate(240deg)", 
            backgroundColor: "#A70653", 
            animationTimingFunction: "linear"
          },
          "99%": {  
            transform: "rotate(240deg)", 
            backgroundColor: "#A70653", 
            animationTimingFunction: "linear"
          },
          "100%": { 
            transform: "rotate(240deg)", 
            backgroundColor: "#A70653", 
            animationTimingFunction: "linear"
          }
        },
        
        spinCustom: {
          "0%": {
            transform: "rotate(0deg)",
          },
          "50%": {
            transform: "rotate(2deg)",
          },
          "100%": {
            transform: "rotate(0deg)",
          },
        },
        spinCustom2: {
          "0%": {
            transform: "rotate(0deg)",
          },
          "50%": {
            transform: "rotate(-2deg)",
          },
          "100%": {
            transform: "rotate(0deg)",
          },
        },
        bounce: {
          "0%, 100%": {
            transform: "translateY(-10%)",
            animationTimingFunction: "cubic-bezier(0.8, 0, 1, 1)",
          },
          "50%": {
            transform: "translateY(0)",
            animationTimingFunction: "cubic-bezier(0, 0, 0.2, 1)",
          },
        },
        bounceSpin: {
          "0%": {
            transform: "translateY(-10%) rotate(0deg)",
            animationTimingFunction: "linear",
          },
          "50%": {
            transform: "translateY(10%) rotate(180deg)",
            animationTimingFunction: "linear",
          },
          "100%": {
            transform: "translateY(-10%) rotate(360deg)",
            animationTimingFunction: "linear",
          },
        },
        scaleAnim: {
          "0%": { transform: "scaleX(2)" },
          "50%": { transform: "scaleX(1)" }, // ✅ Reduced from 20 to 2
          "100%": { transform: "scaleX(2)" },
        },
      },
      fontFamily: {
        title: ['title', 'sans-serif'], // Match @font-face name
        subtitle: ['subtitle', 'sans-serif'], // Match @font-face name
      },
    },
  },
  plugins: [],
} satisfies Config;
