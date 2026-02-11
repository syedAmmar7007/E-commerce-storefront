import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../fire-base-config/fireBaseConfig";
import ProductCard from "../component/product-card";
import CategoryFilter from "../component/category";
import { useCart } from "../store/cart-context";

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart(); // use global addToCart

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const ref = collection(db, "products");
      const q =
        category === "all"
          ? ref
          : query(ref, where("category", "==", category));
      const snap = await getDocs(q);
      setProducts(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    };
    fetchProducts();
  }, [category]);

  return (
    <div className="bg-[#F2E3BB] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-14">
          <h1 className="text-4xl font-bold text-[#005F02]">
            Discover Natural Products
          </h1>
          <p className="mt-3 text-[#427A43] max-w-xl">
            Hand-picked premium items designed for quality and sustainability
          </p>
        </div>

        <CategoryFilter selected={category} setSelected={setCategory} />

        {loading && <p className="text-[#427A43]">Loading products...</p>}
        {!loading && products.length > 0 && (
          <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
