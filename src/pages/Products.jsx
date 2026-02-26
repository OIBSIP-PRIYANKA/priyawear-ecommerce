import React, { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const ITEMS_PER_PAGE = 8;

const Products = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [page, setPage] = useState(1);

  // 🔎 Filter + Search + Sort
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Category filter
    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (p) => p.category === selectedCategory
      );
    }

    // Search filter
    if (searchTerm.trim() !== "") {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sorting
    if (sortOption === "low-high") {
      filtered.sort(
        (a, b) => a.discountedPrice - b.discountedPrice
      );
    }

    if (sortOption === "high-low") {
      filtered.sort(
        (a, b) => b.discountedPrice - a.discountedPrice
      );
    }

    return filtered;
  }, [products, selectedCategory, searchTerm, sortOption]);

  const paginatedProducts = filteredProducts.slice(
    0,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 mt-20">
      
      {/* SEARCH + SORT */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setPage(1);
          }}
          className="w-full md:w-1/3 px-4 py-2 border rounded-lg"
        />

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="px-4 py-2 border rounded-lg"
        >
          <option value="">Sort By</option>
          <option value="low-high">
            Price: Low to High
          </option>
          <option value="high-low">
            Price: High to Low
          </option>
        </select>
      </div>

      {/* CATEGORY FILTER */}
      <div className="flex flex-wrap gap-4 mb-10">
        {["all", "men", "women", "kids", "accessories"].map(
          (cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setPage(1);
              }}
              className={`px-5 py-2 rounded-full ${
                selectedCategory === cat
                  ? "bg-black text-white"
                  : "bg-gray-200"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          )
        )}
      </div>

      {/* EMPTY STATE */}
      {paginatedProducts.length === 0 ? (
        <p className="text-center text-gray-500">
          No products found.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {paginatedProducts.map((product) => (
            <div
              key={product.id}
              className="relative bg-white rounded-xl shadow hover:shadow-xl transition"
            >
              {/* BADGE */}
              {product.badge && (
                <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                  {product.badge}
                </span>
              )}

              <img
                src={product.images?.[0]?.imageUrl}
                alt={product.name}
                className="h-48 w-full object-cover rounded-t-xl"
              />

              <div className="p-4">
                <h3 className="text-lg font-semibold">
                  {product.name}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  {product.description}
                </p>

                {/* ⭐ Rating */}
                <div className="flex items-center gap-1 mt-2 text-yellow-500">
                  {"⭐".repeat(
                    Math.floor(product.rating || 4)
                  )}
                  <span className="text-gray-600 text-sm">
                    ({product.rating || 4})
                  </span>
                </div>

                {/* PRICE */}
                <div className="mt-3 flex gap-2 items-center">
                  <span className="text-xl font-bold">
                    ₹{product.discountedPrice}
                  </span>
                  <span className="line-through text-gray-400">
                    ₹{product.price}
                  </span>
                </div>

                {/* STOCK STATUS */}
                <p
                  className={`text-sm mt-2 ${
                    product.quantity > 0
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {product.quantity > 0
                    ? "In Stock"
                    : "Out of Stock"}
                </p>

                <button
                  disabled={product.quantity === 0}
                  onClick={() =>
                    dispatch(addToCart(product))
                  }
                  className={`mt-4 w-full py-2 rounded ${
                    product.quantity > 0
                      ? "bg-black text-white hover:bg-gray-800"
                      : "bg-gray-300 cursor-not-allowed"
                  }`}
                >
                  {product.quantity > 0
                    ? "Add to Cart"
                    : "Out of Stock"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* LOAD MORE */}
      {paginatedProducts.length < filteredProducts.length && (
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setPage((p) => p + 1)}
            className="px-6 py-3 bg-black text-white rounded hover:bg-gray-800"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default Products;