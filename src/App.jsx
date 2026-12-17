import React, { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { NotFoundState } from "./components/Sections";
import Home from "./pages/Home";
import BookProfessional from "./pages/BookProfessional";
import ContactUs from "./pages/ContactUs";
import AboutUs from "./pages/AboutUs";
import TermAndCondition from "./pages/TermAndCondition";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";
import ServiceDetails from "./pages/ServiceDetails";
import DeepServiceDetails from "./pages/DeepServiceDetails";

// Go to the top on every page change, or to the #section when the link has one.
const ScrollManager = () => {
  const { pathname, search, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    // "instant" so a new page doesn't animate up from the old scroll position.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, search, hash]);
  return null;
};

function App() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book-professional" element={<BookProfessional />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/term-condition" element={<TermAndCondition />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog-details" element={<BlogDetails />} />
          <Route path="/service-details" element={<ServiceDetails />} />
          <Route path="/deep-service-details" element={<DeepServiceDetails />} />
          <Route path="*" element={<NotFoundState />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
