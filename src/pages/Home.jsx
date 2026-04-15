import axios from "axios";
import { useState, useEffect } from "react";

const PRODUCTS = 8;

const Home = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(PRODUCTS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        "https://api.escuelajs.co/api/v1/products",
      );
      // console.log(response.data);
      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (value) => {
    const searchValue = value.toLowerCase();

    if (searchValue === "") {
      setFilteredProducts(products);
      return;
    }

    const filtered = products.filter((product) => {
      return product.title.toLowerCase().includes(searchValue);
    });

    setFilteredProducts(filtered);
  };

  const handleFilteredByPrice = (value) => {
    const sortedProducts = [...filteredProducts];

    if (value == "lth") {
      sortedProducts.sort((a, b) => a.price - b.price);
    }

    if (value == "htl") {
      sortedProducts.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(sortedProducts);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PRODUCTS);
  };

  if (loading) {
    return (
      <h1 className="h-screen flex items-center justify-center font-extrabold text-green-600 text-2xl">
        Loading...
      </h1>
    );
  }

  if (error) {
    return (
      <h1 className="h-screen flex items-center justify-center text-red-600 text-2xl">
        {error},{" "}
        <span className="ml-1 font-extrabold">check console for more info</span>
      </h1>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 p-4 sm:p-6">
      {/* HEADING */}
      <h1 className="flex items-center justify-center mb-6 text-2xl font-extrabold text-orange-500">Mini Dashboard</h1>
      {/* SORTING */}
      <div className="max-w-6xl mx-auto mb-6 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
        {/* SEARCH BY NAME */}
        <input
          type="text"
          placeholder="Search products..."
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full sm:w-1/2 px-4 py-2 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* SEARCH BY PRICE */}
        <select
          onClick={(e) => handleFilteredByPrice(e.target.value)}
          className="w-full sm:w-1/4 px-4 py-2 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Sort By Price</option>
          <option value="lth">Low to High</option>
          <option value="htl">High to Low</option>
        </select>
      </div>

      {/* PRODUCT DISPLAY */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.slice(0, visibleCount).map((ele, index) => (
          <div
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
            key={index}
          >
            <img
              className="h-48 w-full overflow-hidden bg-gray-100"
              src={ele.images[0]}
              alt={ele.title}
            />
            <div className="p-4 flex flex-col gap-2">
              <h1 className="font-semibold text-gray-800 line-clamp-2">
                {ele.title}
              </h1>
              <span className="text-orange-500 font-bold text-lg">
                ${ele.price}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* lOAD MORE BUTTON */}
      {visibleCount < products.length && (
          <div className="mt-12 text-center">
            <button
              onClick={handleLoadMore}
              className="px-8 py-3 rounded-md bg-orange-500 text-white"
            >
              Load More
            </button>
          </div>
        )}
    </section>
  );
};

export default Home;