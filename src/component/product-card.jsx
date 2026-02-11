import { addDoc, collection } from "firebase/firestore";
import { db } from "../fire-base-config/fireBaseConfig";
import { useAuth } from "../store/Ecomerce-store";
import { useCart } from "../store/cart-context";


const ProductCard = ({ product,addToCart }) => {
  const { user } = useAuth();


const { fetchCart } = useCart();

// const addToCart = async () => {
//   if (!user) return alert("Login first!");

//   const cartRef = collection(db, "carts", user.uid, "items");
//   await addDoc(cartRef, {
//     productId: product.id,
//     title: product.title,
//     price: product.price,
//     image: product.image,
//     quantity: 1,
//     addedAt: new Date(),
//   });

//   alert("✅ Added to cart!");
//   fetchCart(); // 🔥 refresh cart
// };

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-[#427A43]/20 hover:shadow-2xl transition-all duration-300">
      <div className="relative h-60 overflow-hidden bg-[#F2E3BB]">
        <img src={product.image} alt={product.title} className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
        <span className="absolute top-4 left-4 bg-white/90 px-4 py-1 rounded-full text-xs font-semibold text-[#005F02]">
          {product.category}
        </span>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-[#005F02] line-clamp-1">{product.title}</h3>
        <p className="mt-2 text-2xl font-bold text-[#427A43]">${product.price}</p>
        <button
          onClick={() => addToCart(product)}
          className="mt-6 w-full rounded-xl bg-[#005F02] text-white py-3 font-semibold hover:bg-[#427A43] active:scale-95 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};


export default ProductCard;
