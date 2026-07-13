import { useState } from "react";

function ProductCard({ product }) {
  const [count, setCount] = useState(0);

  return (
    <div style={styles.card}>
      <img src={product.img} alt="" style={styles.img} />

      <h4>Product: {product.pname}</h4>
      <h4>Company: {product.cname}</h4>
      <h4>Price: ₹{product.price}</h4>

      {/* Counter */}
      <div>
        <button onClick={() => setCount(count - 1)}>-</button>
        <span style={{ margin: "0 10px" }}>{count}</span>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>
    </div>
  );
}

const styles = {
    
  card: {
    height: "450px",
    width: "240px",
    border: "2px solid #773344",
    backgroundColor: "#F1FFEB",
    borderRadius: "20px",
    padding: "20px",
    textAlign: "center"
  },
  img: {
    height: "240px",
    width: "180px",
    objectFit: "cover",
    borderRadius: "20px"
  }

};

export default ProductCard;