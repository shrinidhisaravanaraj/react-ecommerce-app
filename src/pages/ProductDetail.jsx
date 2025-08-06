import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams(); // Get product ID from URL
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart(); // Access addToCart from context

  // Fetch product details when component loads
  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  // Show loading text until data is fetched
  if (!product) {
    return (
      <div className="text-center text-xl mt-10 text-gray-600">Loading...</div>
    );
  }

  // Render product details
  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Back to Products Link */}
      <Link
        to="/"
        className="inline-block mb-4 text-blue-500 hover:underline text-sm"
      >
        ← Back to Products
      </Link>

      <div className="bg-white shadow-md rounded-lg p-6">
        {/* Title */}
        <h1 className="text-3xl font-bold mb-6 text-center">{product.title}</h1>

        {/* Layout: Image + Info */}
        <div className="flex flex-col md:flex-row gap-8 items-center">
          {/* Product Image */}
          <img
            src={product.image}
            alt={product.title}
            className="w-full md:w-1/2 h-80 object-contain border rounded"
          />

          {/* Product Info */}
          <div className="text-gray-700 flex-1">
            <p className="mb-4">{product.description}</p>
            <p className="text-2xl font-bold text-blue-600">
              ${product.price}
            </p>

            {/* Add to Cart Button */}
            <button
              onClick={() => addToCart(product)}
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
