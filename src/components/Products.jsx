
import { useState } from "react";

function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "Classic Black Abaya",
      price: "Rs. 5,500",
      image: "/Elegant Black Abaya Portrait.png",
      category: "EVERYDAY ELEGANCE",
      description:
        "A timeless black abaya designed for effortless everyday elegance. Its graceful silhouette makes it suitable for daily wear and special occasions.",
    },
    {
      id: 2,
      name: "Elegant Beige Abaya",
      price: "Rs. 6,500",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-ekhmut_bDAxM2cK4dp5qHaRMltJDY-ZBJgbvTuIYHA&s=10",
      category: "TIMELESS COLLECTION",
      description:
        "A sophisticated beige abaya with a minimal and elegant look. Perfect for women who love soft tones and timeless modest fashion.",
    },
    {
      id: 3,
      name: "Burgundy Embroidered Luxury Abaya",
      price: "Rs. 8,500",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlgcJzXJipHQpGyVLEnAIJ2uW4PwCDyUbYkRqPvZbPhQpQH-QdKgXEvvc&s=10",
      category: "PREMIUM EDITION",
      description:
        "A luxurious burgundy abaya featuring an elegant embroidered look. A beautiful choice for festive gatherings and special events.",
    },
    {
      id: 4,
      name: "Modern Open Abaya",
      price: "Rs. 7,000",
      image: "https://i.pinimg.com/736x/9c/60/dd/9c60dd66c218c49c9b2351c9d1f86196.jpg",
      category: "MODERN MODESTY",
      description:
        "A modern open-style abaya that combines contemporary fashion with modest elegance. Style it with your favourite inner outfit.",
    },
    {
      id: 5,
      name: "Luxury Chocolate Abaya",
      price: "Rs. 7,500",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeAQSbRxw7fSL3dX8aX7PrTRZJvzz2Kp5VdWX37R2uk549ABtFBupqdKY&s=10",
      category: "LUXURY COLLECTION",
      description:
        "A rich, elegant design for a refined wardrobe. Its understated style makes it easy to wear for both casual and formal occasions.",
    },
    {
      id: 6,
      name: "Minimal Cream Abaya",
      price: "Rs. 6,000",
      image: "https://i0.wp.com/alsanaya.com/wp-content/uploads/2024/06/WhatsApp-Image-2024-06-03-at-3.51.41-PM.webp?fit=1066%2C1600&ssl=1",
      category: "MINIMAL COLLECTION",
      description:
        "A soft cream-toned look for lovers of minimal fashion. An elegant addition to your modest wardrobe.",
    },
    {
      id: 7,
      name: "Premium Occasion Abaya",
      price: "Rs. 9,000",
      image: "https://tgmstore.pk/cdn/shop/files/ChatGPTImageAug8_2026at06_33_42PM_1080x.png?v=1786465904",
      category: "OCCASION WEAR",
      description:
        "An elegant occasion-wear design created for memorable gatherings and celebrations.",
    },
    {
      id: 8,
      name: "Classic Modest Abaya",
      price: "Rs. 5,800",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwq60PPaW2RTOgGUG6bSt3Wj-Tt059tpziEO-3p4e0nNMygcsuOOLNbMs&s=10",
      category: "CLASSIC COLLECTION",
      description:
        "A versatile modest design that brings simplicity and elegance together for your everyday wardrobe.",
    },
  ];

  return (
    <section className="products-section">
      <div className="products-heading">
        <p>CURATED FOR YOU</p>
        <h2>
          New <span>Arrivals</span>
        </h2>
        <p>Discover elegance in every detail.</p>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>

            <p className="product-category">{product.category}</p>
            <h3>{product.name}</h3>
            <p className="product-price">{product.price}</p>

            <button
              className="product-button"
              onClick={() => setSelectedProduct(product)}
            >
              VIEW PRODUCT
            </button>
          </div>
        ))}
      </div>

      {/* PRODUCT DETAILS POPUP */}
      {selectedProduct && (
        <div
          onClick={() => setSelectedProduct(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.65)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              width: "100%",
              maxWidth: "850px",
              maxHeight: "90vh",
              overflowY: "auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              position: "relative",
            }}
          >
            <button
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
              style={{
                position: "absolute",
                top: "12px",
                right: "15px",
                background: "#29251f",
                color: "#fff",
                width: "35px",
                height: "35px",
                fontSize: "22px",
                zIndex: 2,
              }}
            >
              ×
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              style={{
                width: "100%",
                height: "100%",
                minHeight: "300px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "35px 25px" }}>
              <p
                style={{
                  color: "#a48662",
                  fontSize: "12px",
                  letterSpacing: "2px",
                  marginBottom: "15px",
                }}
              >
                {selectedProduct.category}
              </p>

              <h2
                style={{
                  fontFamily: "Georgia, serif",
                  fontSize: "28px",
                  color: "#29251f",
                  marginBottom: "18px",
                }}
              >
                {selectedProduct.name}
              </h2>

              <p
                style={{
                  color: "#a48662",
                  fontSize: "21px",
                  fontWeight: "bold",
                  marginBottom: "20px",
                }}
              >
                {selectedProduct.price}
              </p>

              <p
                style={{
                  color: "#666",
                  lineHeight: "1.8",
                  fontSize: "14px",
                }}
              >
                {selectedProduct.description}
              </p>

              <button
                onClick={() => setSelectedProduct(null)}
                style={{
                  background: "#29251f",
                  color: "#fff",
                  padding: "13px 25px",
                  marginTop: "28px",
                  width: "100%",
                }}
              >
                CONTINUE EXPLORING
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Products;
