import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  // Simulate API call (you could use a real API instead)
  useEffect(() => {
    const products = [
      { id: 1, name: "Laptop", price: 60000, description: "High performance laptop for work and gaming." },
      { id: 2, name: "Smartphone", price: 30000, description: "Latest model with excellent camera and battery life." },
      { id: 3, name: "Headphones", price: 2000, description: "Noise-cancelling headphones for immersive sound." },
      { id: 4, name: "Keyboard", price: 1500, description: "Mechanical keyboard with RGB lighting." },
    ];

    const found = products.find((p) => p.id === parseInt(id));
    setProduct(found);
  }, [id]);

  if (!product) return <p>Product not found.</p>;

  return (
    <div className="page product-details">
      <h2>{product.name}</h2>
      <p>
        <strong>Price:</strong> ₹{product.price}
      </p>
      <p>{product.description}</p>
    </div>
  );
}

export default ProductDetails;
