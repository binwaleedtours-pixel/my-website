import React, { useState, useEffect, useCallback, lazy, Suspense } from "react";
import { Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Standard Components
import Header from "./header";
import Hero from "./Hero";
import SplitCards from "./SplitCards";
import Expeditions from "./Expeditions";
import Gallery from "./Gallery";
import AboutSection from "./AboutSection";
import Features from "./Features";
import VideoCarousel from "./VideoCarousel";
import Contact_Us from "./Contact_Us";
import Footer from "./Footer";
// Page Views
import CustomizeTour from "./CustomizeTour";
import About from "./About";
import Our_Gallery from "./Our_Gallery";
import TourDetailPage from "./TourDetailPage";
import Privacypolicy from "./Privacypolicy";
import Termandconditions from "./Termandconditions";
import OurTour from "./OurTour";
// GSAP Preloader Component
import Preloader from "./Preloader";
gsap.registerPlugin(ScrollTrigger);

// New Year 2027 campaign page: loaded only when someone opens it
const NewYearTour = lazy(() => import("./NewYearTour"));
const NEW_YEAR_PATH = "/new-year-special-swat-kalam";
const isNewYearPath = (pathname) =>
  pathname.toLowerCase().replace(/\/+$/, "") === NEW_YEAR_PATH;

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Home() {
  return (
    <>
      <Hero />
      <SplitCards />
      <Expeditions />
     
      <AboutSection />
       <VideoCarousel />
      <Features />
     
 <Gallery />
    </>
  );
}

function App() {
  const { pathname } = useLocation();
  const clicked = useNavigationType() !== "POP"; // fade between pages, not on first load
  const isNewYear = isNewYearPath(pathname);

  const [loading, setLoading] = useState(() => {
    try {
      return !sessionStorage.getItem("hasVisited");
    } catch {
      return true;
    }
  });

  const handlePreloaderComplete = useCallback(() => {
    try {
      sessionStorage.setItem("hasVisited", "true");
    } catch {
      /* ignore */
    }
    setLoading(false);
  }, []);

  // Preloader ke baad ScrollTrigger positions dobara calculate karo
  useEffect(() => {
    if (!loading) {
      const t = setTimeout(() => ScrollTrigger.refresh(), 150);
      return () => clearTimeout(t);
    }
  }, [loading]);

  // Jab tak preloader chal raha hai, sirf preloader dikhao
  if (loading) {
    return <Preloader onComplete={handlePreloaderComplete} />;
  }

  return (
    <>
      <ScrollToTop />

      <Header />

      <div className={clicked ? "page-fade" : undefined} key={pathname}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tour/:slug" element={<TourDetailPage />} />
        <Route path="/About" element={<About />} />
        <Route path="/Our_Gallery" element={<Our_Gallery />} />
        <Route path="/ourTour" element={<OurTour />} />
        <Route path="/Contact_Us" element={<Contact_Us />} />
        <Route path="/privacypolicy" element={<Privacypolicy />} />
        <Route path="/termandconditions" element={<Termandconditions />} />
        <Route path="/customizetours" element={<CustomizeTour />} />
        <Route
          path={NEW_YEAR_PATH}
          element={
            <Suspense fallback={<div style={{ minHeight: "100vh", background: "#051a17" }} />}>
              <NewYearTour />
            </Suspense>
          }
        />
      </Routes>
      </div>

      {/* The campaign page has its own footer */}
      {!isNewYear && <Footer />}
    </>
  );
}

export default App;