import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import { Footer } from "./components/footer";
import { Navbar } from "./components/navbar";
import { OurProducts } from "./pages/our-products";
import AboutUs from "./pages/about-us";
import { Blog } from "./pages/blog";
import Contact from "./pages/contact";
import { TermsConditions } from "./pages/terms-conditions";

const App = () => {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" Component={Home} />
        <Route path="/our-products" Component={OurProducts} />
        <Route path="/about-us" Component={AboutUs} />
        <Route path="/blog" Component={Blog} />
        <Route path="/contact" Component={Contact} />
        <Route path="/terms-conditions" Component={TermsConditions} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
