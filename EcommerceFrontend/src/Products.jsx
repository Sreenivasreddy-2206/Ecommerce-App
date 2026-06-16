import { useState, useEffect } from "react";
import Card from "./Card";

function Products({ search }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="products-container">
      {filteredProducts.map((p) => (
        <Card
          key={p._id}
          image={p.image}
          title={p.title}
          price={p.price}
        />
      ))}
    </div>
  );
}

export default Products;