
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-subtitle">THE ART OF MODEST FASHION</p>

        <h1>
          Elegance <br />
          Beyond <span>Trends.</span>
        </h1>
        

        <p className="hero-description">
          Discover timeless abayas crafted for women
          who embrace elegance, confidence and modesty.
        </p>

        <button className="hero-btn">
          SHOP COLLECTION
        </button>
      </div>

      <div className="hero-image">
        <img
          src="../public/Hesa hero.png.png"
          alt="Luxury fashion collection"
        />
      </div>
    </section>
  );
}

export default Hero;
