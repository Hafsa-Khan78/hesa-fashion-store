
function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Ayesha",
      review:
        "Beautiful abaya with amazing quality. The fabric and finishing are absolutely lovely.",
    },
    {
      id: 2,
      name: "Fatima",
      review:
        "I love the elegant design and comfortable fabric. Perfect for everyday modest fashion.",
    },
    {
      id: 3,
      name: "Zara",
      review:
        "The embroidery and details are beautiful. HESA has such a graceful collection.",
    },
  ];

  return (
    <section className="testimonials-section">
      <div className="testimonials-heading">
        <p>CLIENT EXPERIENCES</p>
        <h2>Words of <span>Elegance</span></h2>
        <p>What our customers say about HESA.</p>
      </div>

      <div className="reviews-grid">
        {reviews.map((item) => (
          <div className="review-card" key={item.id}>
            <div className="review-stars">★★★★★</div>
            <p className="review-text">"{item.review}"</p>
            <h3>{item.name}</h3>
            <span>HESA CUSTOMER</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
