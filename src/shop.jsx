
import { useState } from "react";

function Shop({ cart = [], setCart }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "Classic Black Abaya",
      price: 3500,
      category: "Abaya",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm4HG7vzomsfVNwg9oJhtxvYnNsucSO45LTIU7N74s0A&s=1000",
      description: "A timeless black abaya designed for comfortable everyday wear with a graceful and elegant look."
    },
    {
      id: 2,
      name: "Elegant Beige Abaya",
      price: 5500,
      category: "Elegant Abaya",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbo9qISWLdq7KL092Cn9yxWrUVnEhR-6v7EzkqT9dlbg&s=10",
      description: "A beautiful beige abaya for women who love soft colors and sophisticated modest fashion."
    },
    {
      id: 3,
      name: "Premium Hijab",
      price: 1000,
      category: "Hijab",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK4NlJfcuB3PKAW8PoGUVIhhAHQpvXXc3hIrEye-yfNA&s",
      description: "A versatile premium hijab that adds a graceful touch to your everyday outfits."
    },
    {
      id: 4,
      name: "Modest Everyday Abaya",
      price: 4000,
      category: "Modest Abaya",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO-NAUDGYVmgpsF9_o-TY9OcbU4wRQWTMyE-_dSGWCFxVE1_-VyWVVFd7j&s=10",
      description: "A comfortable modest abaya designed for daily wear and effortless styling."
    },
    {
      id: 5,
      name: "Printed Floral Abaya",
      price: 4800,
      category: "Printed Abaya",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFFBolbp7SvcprDmFO4JSoHN03fPC-LjQ0qx2chvb6d7wtGMmvNprQjyM&s=10",
      description: "A stylish printed abaya for a graceful and distinctive look."
    },
    {
      id: 6,
      name: "Luxury Elegant Abaya",
      price: 7500,
      category: "Elegant Abaya",
      image: "../public/abaya 4.png.png",
      description: "An elegant design made for special occasions and refined modest styling."
    },
    {
      id: 7,
      name: "Soft Everyday Hijab",
      price: 1500,
      category: "Hijab",
      image: "https://zarwahijab.com/cdn/shop/files/sand.png?v=1778341856",
      description: "A soft and versatile hijab that complements your everyday wardrobe."
    },
    {
      id: 8,
      name: "Modern Modest Abaya",
      price: 6200,
      category: "Modest Abaya",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq_TYeznemhV-BNpmkrq9epNofXAghMOWKoulIlxKcd-YvXb53l5Zd8Vk&s=10",
      description: "A modern modest abaya combining simplicity, comfort and timeless style."
    }
  ];

  const categories = [
    "All",
    "Hijab",
    "Abaya",
    "Printed Abaya",
    "Elegant Abaya",
    "Modest Abaya"
  ];

  const addToCart = (product) => {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });

    alert(`${product.name} successfully added to cart!`);
  };

  let filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (sortOrder === "lowToHigh") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  } else if (sortOrder === "highToLow") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  const cartCount = cart.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );

  return (
    <section className="bg-[#f8f5ef] min-h-screen px-[7%] py-16">

      {/* PAGE HEADING */}
      <div className="text-center mb-12">
        <p className="text-xs tracking-[4px] text-[#a48662] mb-3">
          DISCOVER YOUR STYLE
        </p>

        <h1 className="text-4xl md:text-5xl font-serif text-[#29251f]">
          Our Collection
        </h1>

        <p className="text-gray-500 mt-4">
          Explore timeless modest fashion designed with elegance.
        </p>
      </div>

      {/* SEARCH BAR */}
      <div className="max-w-xl mx-auto mb-10">
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search abayas, hijabs..."
          className="w-full bg-white border border-[#e5ddd2] px-5 py-4 outline-none focus:border-[#a48662] transition"
        />
      </div>

      {/* CATEGORY FILTERS */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-3 text-sm transition duration-300 ${
              selectedCategory === category
                ? "bg-[#29251f] text-white"
                : "bg-white text-[#29251f] border border-[#e5ddd2] hover:bg-[#a48662] hover:text-white"
            }`}
          >
            {category === "All" ? "All Products" : category}
          </button>
        ))}
      </div>

      {/* PRODUCTS COUNT AND SORT */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
        <div>
          <h2 className="text-xl font-serif text-[#29251f]">
            {selectedCategory === "All" ? "All Products" : selectedCategory}
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            {filteredProducts.length} Products Available
          </p>
        </div>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="bg-white border border-[#e5ddd2] px-4 py-3 text-sm outline-none focus:border-[#a48662]"
        >
          <option value="default">Sort: Default</option>
          <option value="lowToHigh">Price: Low to High</option>
          <option value="highToLow">Price: High to Low</option>
        </select>
      </div>

      {/* PRODUCT CARDS */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-sm hover:shadow-xl transition duration-300 group"
            >
              <div className="h-72 overflow-hidden bg-[#e9e1d5]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-5">
                <p className="text-xs text-[#a48662] mb-2 tracking-wider">
                  {product.category.toUpperCase()}
                </p>

                <h3 className="font-serif text-lg text-[#29251f]">
                  {product.name}
                </h3>

                <p className="mt-3 text-[#a48662] font-semibold">
                  Rs. {product.price.toLocaleString("en-PK")}
                </p>

                <div className="flex flex-col gap-3 mt-5">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="w-full border border-[#a48662] py-3 text-sm hover:bg-[#a48662] hover:text-white transition"
                  >
                    VIEW PRODUCT
                  </button>

                  <button
                    onClick={() => addToCart(product)}
                    className="w-full bg-[#29251f] text-white py-3 text-sm hover:bg-[#a48662] transition"
                  >
                    ADD TO CART
                  </button>
                </div>
              </div>
            </div>
          ))}

        </div>
      ) : (
        <div className="text-center py-20 bg-white">
          <h2 className="text-2xl font-serif text-[#29251f]">
            No Products Found
          </h2>

          <p className="text-gray-500 mt-3">
            Try another search or select a different category.
          </p>

          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("All");
              setSortOrder("default");
            }}
            className="mt-6 bg-[#29251f] text-white px-8 py-3 hover:bg-[#a48662] transition"
          >
            CLEAR FILTERS
          </button>
        </div>
      )}

      {/* CART COUNT */}
      <p className="text-right mt-8 text-sm text-[#a48662]">
        Cart Items: {cartCount}
      </p>

      {/* PRODUCT DETAILS POPUP */}
      {selectedProduct && (
        <div
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto grid grid-cols-1 sm:grid-cols-2"
          >
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-3 right-3 z-10 bg-[#29251f] text-white w-9 h-9 text-xl"
            >
              ×
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full h-full min-h-[300px] object-cover"
            />

            <div className="p-7 md:p-9 flex flex-col justify-center">
              <p className="text-xs tracking-[3px] text-[#a48662] mb-4">
                {selectedProduct.category.toUpperCase()}
              </p>

              <h2 className="text-3xl font-serif text-[#29251f]">
                {selectedProduct.name}
              </h2>

              <p className="text-xl font-semibold text-[#a48662] mt-5">
                Rs. {selectedProduct.price.toLocaleString("en-PK")}
              </p>

              <p className="text-gray-600 text-sm leading-7 mt-6">
                {selectedProduct.description}
              </p>

              <button
                onClick={() => addToCart(selectedProduct)}
                className="w-full bg-[#29251f] text-white py-4 mt-8 hover:bg-[#a48662] transition"
              >
                ADD TO CART
              </button>

              <button
                onClick={() => setSelectedProduct(null)}
                className="w-full border border-[#a48662] text-[#29251f] py-4 mt-3 hover:bg-[#a48662] hover:text-white transition"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}

export default Shop;
