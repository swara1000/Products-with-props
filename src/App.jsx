import { useState } from "react";
import productsData from "./data";
import ProductCard from "./ProductCard";

function App() {
  const [products, setProducts] = useState(productsData);
  const [search, setSearch] = useState("");

  // Search
  const filteredProducts = products.filter((p) =>
    p.pname.toLowerCase().includes(search.toLowerCase())
  );

  // Sort
  const sortProducts = (type) => {
    let sorted = [...products];

    if (type === "high") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (type === "low") {
      sorted.sort((a, b) => a.price - b.price);
    }

    setProducts(sorted);
  };

  return (
    <div style={{ backgroundColor: "#E3B5A4", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center" }}>Product List</h1>

      {/* Search */}
      <div style={{ textAlign: "center" }}>
        <input
          type="text"
          placeholder="Search"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Sort */}
      <div style={{ textAlign: "center", margin: "10px" }}>
        <select onChange={(e) => sortProducts(e.target.value)}>
          <option value="">Default</option>
          <option value="high">High to Low</option>
          <option value="low">Low to High</option>
        </select>
      </div>

      {/* Products */}
      <div style={styles.container}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))
        ) : (
          <h3>No product found</h3>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap"
  }
};

export default App;