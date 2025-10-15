import { useState, useEffect } from "react";
import type { Product } from "../types/Products";
import * as UI from "../library/primereact";
import { getProducts } from "../services/Products";
import "../css/PagesStyles/Products.css";

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getProducts();
        setProducts(res);
      } catch (error) {
        console.error("Error cargando productos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="spinner-overlay">
        <UI.ProgressSpinner strokeWidth="6" animationDuration="3s" style={{ color: "white" }} />
        <h1 className="spinner-title">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="products-container">
      <h1 className="products-title">Our Products</h1>
      <div className="products-grid">
        {products.map((product) => (
          <UI.Card key={product.id} title={product.name} subTitle={`$${product.price}`} className="product-card">
            {product.imageUrl && (
              <UI.Image src={product.imageUrl} alt={product.name} width="100%" height="150" preview style={{ objectFit: "cover", marginBottom: "10px" }}/>
            )}
            <p>{product.description}</p>
            <UI.Button label="Buy" icon="pi pi-shopping-cart" className="p-button-success" style={{ width: "100%" }} />
          </UI.Card>
        ))}
      </div>
    </div>
  );
}
