import { useState, useEffect } from "react";
import Card from "./Card";

function Products({ search }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://shopeasy-4bse.onrender.com/products"
        );

        const data = await response.json();

        setProducts(data);
      } catch (err) {
        console.log(err);

        setError(
          "Unable to load products"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts =
    products.filter((product) =>
      product.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  if (loading) {
    return (
      <div className="loading-container">
        <h2>⏳ Loading Products...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>❌ {error}</h2>
      </div>
    );
  }

  return (
    <div className="products-container">
      {filteredProducts.length > 0 ? (
        filteredProducts.map((p) => (
          <Card
            key={p._id}
            image={p.image}
            title={p.title}
            price={p.price}
          />
        ))
      ) : (
        <h2>
          No products found
        </h2>
      )}
    </div>
  );
}

export default Products;