import { Routes, Route } from "react-router-dom";
import "./App.css";
import Nav from "./Components/Home/Hero";
import Second from "./Components/Home/Featured";
import PropertyCard from "./Components/Home/Icon";
import TestimonialsMarquee from "./Components/Home/Card";
import Last from "./Components/Lastcards";
import Footer from "./Components/Footer";
import About from "./Components/About/About";
import Agents from "./Components/Agents/Agents";
import Blog from "./Components/Blog/Blog";
import Properties from "./Components/Properties/Properties";
import Header from "./Components/Home/Header";

// Placeholder pages — not built yet
function Contact() {
  return <div className="pt-40 px-12">Contact page coming soon</div>;
}
function SubmitProperty() {
  return <div className="pt-40 px-12">Submit property page coming soon</div>;
}

function Home() {
  return (
    <>
      <Header />
      <Second />
      <PropertyCard />
      <TestimonialsMarquee />
      <Last />
    </>
  );
}

function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/submit-property" element={<SubmitProperty />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
