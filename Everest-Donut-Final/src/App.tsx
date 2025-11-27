import Aboutus from "./about-us/page";
import Navbar from "./common/navbar";
import Hero from "./home/hero-section";
import { Route, Routes } from "react-router-dom";
import Ventures from "./our-ventures/page";
import Contactus from "./contact-us/page";
import Menu from "./menu/page";
import Footer from "./common/footer";
import Preloader from "./preloader/Preloader";
import TransitionOverlay from "./preloader/transition";


function App() {

  const loads = localStorage.getItem("preloader");

  // localStorage.clear()
  return (
    <>
    {!loads ? (
        <Preloader />
      ) : (
        <>
      <Navbar />
      {/* The overlay goes here */}
      <TransitionOverlay />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about-us" element={<Aboutus />} />
        <Route path="/our-ventures" element={<Ventures />} />
        <Route path="/contact-us" element={<Contactus />} />
        {/* Other routes... */}
      </Routes>
      <Footer />
      </>
      )}
    </>

  );
}

export default App;
