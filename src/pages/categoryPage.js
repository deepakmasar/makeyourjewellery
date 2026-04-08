import { useParams } from "react-router-dom";
import products from "../data/products";
import "../components/Collections/Collections.css";

export default function CategoryPage() {
  const { category } = useParams();

  const items = products[category] || [];

  return (
    <div className="collections-page">
      <h1>{category.toUpperCase()}</h1>

      <div className="collectionDisplayCards">
        {items.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="product-info">
              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>
              {/* <button>View Product</button> */}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}