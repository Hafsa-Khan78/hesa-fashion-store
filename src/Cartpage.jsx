
import { Link } from "react-router-dom";

function CartPage({ cart, setCart }) {

  const removeItem = (name) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.name !== name)
    );
  };

  const changeQuantity = (name, amount) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.name === name
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const getPrice = (price) => {
    return Number(String(price).replace(/[^0-9.]/g, "")) || 0;
  };

  const total = cart.reduce(
    (sum, item) =>
      sum + getPrice(item.price) * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <section className="bg-[#f8f5ef] min-h-screen px-[7%] py-16">

      <div className="text-center mb-12">
        <p className="text-xs tracking-[4px] text-[#a48662] mb-3">
          YOUR SELECTION
        </p>

        <h1 className="text-4xl font-serif text-[#29251f]">
          Shopping Cart
        </h1>
      </div>

      {cart.length === 0 ? (

        <div className="text-center py-20 bg-white shadow-sm">
          <h2 className="text-2xl font-serif text-[#29251f]">
            Your Cart is Empty
          </h2>

          <p className="text-gray-500 mt-4">
            You haven't added any products yet.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-7 bg-[#29231f] text-white px-8 py-3 hover:bg-[#a48662] transition"
          >
            Continue Shopping
          </Link>
        </div>

      ) : (

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-5">

            {cart.map((item) => (
              <div
                key={item.name}
                className="bg-white p-5 flex flex-col sm:flex-row gap-5 shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full sm:w-32 h-36 object-cover"
                />

                <div className="flex-1">
                  <p className="text-xs text-[#a48662]">
                    {item.category}
                  </p>

                  <h3 className="font-serif text-xl mt-2 text-[#29251f]">
                    {item.name}
                  </h3>

                  <p className="text-[#a48662] font-semibold mt-3">
                    {item.price}
                  </p>

                  <div className="flex items-center gap-4 mt-5">

                    <button
                      onClick={() => changeQuantity(item.name, -1)}
                      className="border px-3 py-1"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => changeQuantity(item.name, 1)}
                      className="border px-3 py-1"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeItem(item.name)}
                      className="text-red-600 text-sm ml-3"
                    >
                      Remove
                    </button>

                  </div>
                </div>
              </div>
            ))}

          </div>

          <div className="bg-white p-7 shadow-sm h-fit">

            <h2 className="font-serif text-2xl mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4">
              <span>Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="flex justify-between border-t pt-5 font-semibold">
              <span>Total</span>

              <span className="text-[#a48662]">
                Rs. {total.toLocaleString("en-PK")}
              </span>
            </div>

            <button className="w-full bg-[#29231f] text-white py-3 mt-7 hover:bg-[#a48662] transition">
              Checkout
            </button>

            <button
              onClick={() => setCart([])}
              className="w-full border border-red-400 text-red-500 py-3 mt-3 hover:bg-red-50 transition"
            >
              Empty Cart
            </button>

          </div>

        </div>
      )}

    </section>
  );
}

export default CartPage;
