import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import Sorting from "./components/Sorting";
import Pagination from "./components/Pagination";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const [sortOrder, setSortOrder] = useState("");

  const [selectedProduct, setSelectedProduct] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 8;

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "https://fakestoreapi.com/products"
      );

      setProducts(res.data);
    } catch (err) {
      setError("Gagal mengambil data produk");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get(
        "https://fakestoreapi.com/products/categories"
      );

      setCategories(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleCategoryChange = async (category) => {
    setSelectedCategory(category);

    if (category === "all") {
      fetchProducts();
      return;
    }

    try {
      setLoading(true);

      const res = await axios.get(
        `https://fakestoreapi.com/products/category/${category}`
      );

      setProducts(res.data);
    } catch (err) {
      setError("Gagal filter kategori");
    } finally {
      setLoading(false);
    }
  };

  let filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  if (sortOrder === "asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sortOrder === "desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;

  const currentProducts = filteredProducts.slice(
    firstIndex,
    lastIndex
  );

  return (
    <div className="container">

      <h1>Product Catalog</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <CategoryFilter
        categories={categories}
        onCategoryChange={handleCategoryChange}
      />

      <Sorting
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      {loading && <h2>Loading...</h2>}

      {error && <h2>{error}</h2>}

      <div className="product-grid">
        {currentProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onClick={() =>
              setSelectedProduct(product)
            }
          />
        ))}
      </div>

      <Pagination
        totalProducts={filteredProducts.length}
        productsPerPage={productsPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() =>
            setSelectedProduct(null)
          }
        />
      )}
    </div>
  );
}

export default App;