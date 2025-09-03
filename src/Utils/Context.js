import { createContext, useEffect, useState } from "react";

export const CartContext = createContext({
  products: [],
  cartCount: 0,
  addToCart: () => null,
  removeFromCart: () => null,
  subTotal:0,
  decrement:()=>null,
  increment:()=>null,
});
export const CartProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [subTotal,setSubTotal]=useState(0);
  useEffect(() => {
    calculateCount();
    calculateTotal();
  }, [products]);
  const calculateCount = () => {
    setCartCount(
      products.reduce((total, product) => total + product.quantity, 0)
    );
  };
  const addToCart = (productToAdd, quantity) => {
    const productExists = products.find(
      (product) => product.id === productToAdd.id
    );
    if (productExists) {
      setProducts(
        products.map((product) =>
          product.id === productToAdd.id
            ? { ...product, quantity: product.quantity + quantity }
            : product
        )
      );
    } else {
      setProducts([...products, { ...productToAdd, quantity }]);
    }
  };
  const removeFromCart = (productToRemove) => {
    setProducts(
      products.filter((product) => product.id !== productToRemove.id)
    );
  };
  const calculateTotal=()=>{
  setSubTotal ( products.reduce((total,product)=>total+product.price*product.quantity,0))
  }
  const increment=(productToIncrement)=>{
setProducts(
    products.map((product) =>
    product.id === productToIncrement.id
      ? { ...product, quantity: product.quantity +1 }
      : product
)
)
  }
  const decrement=(productToDecrement)=>{
  
  if(productToDecrement.quantity>1) { setProducts(
        products.map((product) =>
        product.id === productToDecrement.id
          ? { ...product, quantity: product.quantity-1 }
          : product
    )
    )
  }
  }
  const value = { products, cartCount, addToCart, removeFromCart,subTotal ,increment,decrement};

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
