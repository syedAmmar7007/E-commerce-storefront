import { createContext, useContext, useState, useEffect } from "react";
import { db } from "../fire-base-config/fireBaseConfig";
import {
  collection,
  getDoc,
  addDoc,
  deleteDoc,
  setDoc,
  doc,
  getDocs,
} from "firebase/firestore";
import { useAuth } from "./Ecomerce-store";
const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  const fetchCart = async () => {
    if (!user) {
      setCartItems([]);
      setTotal(0);
      setLoading(false);
      return;
    }

    setLoading(true);
    const snap = await getDocs(collection(db, "carts", user.uid, "items"));
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    setCartItems(items);

    const sum = items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );
    setTotal(sum);

    setLoading(false);
  };


const addToCart = async (product) => {
  if (!user) return alert("Login first!");

  const itemRef = doc(db, "carts", user.uid, "items", product.id); // use product.id as doc id
  const itemSnap = await getDoc(itemRef);

  if (itemSnap.exists()) {
    // If already in cart, increment quantity
    await setDoc(
      itemRef,
      { quantity: itemSnap.data().quantity + 1 },
      { merge: true },
    );
  } else {
    // If not in cart, add new document
    await setDoc(itemRef, {
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1,
      addedAt: new Date(),
    });
  }

  alert("✅ Added to cart!");
  fetchCart(); // refresh cart
};

  const removeFromCart = async (itemId) => {
    if (!user) return;
    await deleteDoc(doc(db, "carts", user.uid, "items", itemId));
    fetchCart();
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        total,
        loading,
        fetchCart,
        addToCart,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
};
