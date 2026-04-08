import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Collections from './components/Collections/Collections';
import CategoryPage from './pages/categoryPage'
import Banner from './components/Banner/Banner';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import '../src/App.css'
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Collections />
              <Banner />
              <Contact />
              <Footer />
            </>
          }
        />

        {/* Category Page */}
        <Route path="/category/:category" element={<CategoryPage />} />
      </Routes>
    </>
  );
}

export default App;