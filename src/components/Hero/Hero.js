import './Hero.css';
// import heroImg from '../../assets/images/hero.jpg';

function Hero() {
  return (
    <section className="hero">
      <div className="content">
        <h1>Create Your Signature Jewellery</h1>
        <p>Handcrafted pieces designed just for you.</p>
        {/* <button>Shop Now</button> */}
      </div>
      {/* <img src={heroImg} alt="hero" /> */}
    </section>
  );
}

export default Hero;