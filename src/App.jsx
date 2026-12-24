import { useState, useEffect, useCallback, lazy, Suspense } from "react";
import { Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Page } from "./shared";
import Header from "./header";
import Footer from "./Footer";
import Preloader from "./Preloader";

// Home page sections
import Hero from "./Hero";
import SplitCards from "./SplitCards";
import Expeditions from "./Expeditions";
import AboutSection from "./AboutSection";
import VideoCarousel from "./VideoCarousel";
import Features from "./Features";
import Gallery from "./Gallery";

// Other pages: each one downloads only when someone opens it, so the site starts fast
const OurTour = lazy(() => import("./OurTour"));
const TourDetailPage = lazy(() => import("./TourDetailPage"));
const About = lazy(() => import("./About"));
const Our_Gallery = lazy(() => import("./Our_Gallery"));
const Contact_Us = lazy(() => import("./Contact_Us"));
const CustomizeTour = lazy(() => import("./CustomizeTour"));
const Privacypolicy = lazy(() => import("./Privacypolicy"));
const Termandconditions = lazy(() => import("./Termandconditions"));
const NewYearTour = lazy(() => import("./NewYearTour"));

const NEW_YEAR_PATH = "/new-year-special-swat-kalam";
const isNewYearPath = (pathname) =>
  pathname.toLowerCase().replace(/\/+$/, "") === NEW_YEAR_PATH;

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function Home() {
  return (
    <Page>
      <Hero />
      <SplitCards />
      <Expeditions />
      <AboutSection />
      <Features />
      <VideoCarousel />
      <Gallery />
    </Page>
  );
}

function App() {
  const { pathname } = useLocation();
  const clicked = useNavigationType() !== "POP"; // fade between pages, not on first load
  const isNewYear = isNewYearPath(pathname);

  // The loader shows once per visit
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

  // Preloader ke baad scroll animations ki positions dobara calculate karo
  useEffect(() => {
    if (loading) return undefined;
    const t = setTimeout(() => ScrollTrigger.refresh(), 150);
    return () => clearTimeout(t);
  }, [loading]);

  return (
    <>
      {loading && <Preloader onComplete={handlePreloaderComplete} />}

      {/* The page gets ready behind the loader, so it is there the moment the loader ends */}
      <div className={loading ? "is-loading" : undefined} inert={loading}>
        <ScrollToTop />
        <Header />

        <div className={clicked ? "page-fade" : undefined} key={pathname}>
          <Suspense fallback={<div className="page-wait" />}>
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
              <Route path={NEW_YEAR_PATH} element={<NewYearTour />} />
            </Routes>
          </Suspense>
        </div>

        {/* The New Year page has its own footer */}
        {!isNewYear && <Footer />}
      </div>
    </>
  );
}

export default App;
