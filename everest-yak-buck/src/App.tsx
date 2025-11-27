import Homepage from "./pages/homepage/homepage";
import "./styles/index.css";
import {  Routes, Route, useLocation } from "react-router-dom";
import Nav from "./components/layout/nav";
import Footer from "./components/layout/footer";
import AboutUs from "./pages/about-us/aboutUs";
import Ourventure from "./pages/our-venture/ourVenture";
import ContactUs from "./pages/contact-us/contactUs";
import Menu from "./pages/menu/menu";
import { useEffect } from "react";

function App() {


  const location = useLocation()
  const pathname = location.pathname
  useEffect(()=>{
    window.scrollTo({top: 0, behavior: "smooth"})
  },[pathname])
  return (
    <>
        <Nav />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/our-venture" element={<Ourventure />} />
          <Route path="/contact-us" element={<ContactUs />} />
        </Routes>
        <Footer />
    </>
  );
}

export default App;
