import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Collections from './components/Collections/Collections';
import Banner from './components/Banner/Banner';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import '../src/App.css'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Collections />
      <Banner />
      <Contact />
      <Footer />
    </>
  );
}

export default App;