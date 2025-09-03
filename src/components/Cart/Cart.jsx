import "./Cart.scss";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../Utils/Context";
import { MdClose } from "react-icons/md";
import { BsCartX } from "react-icons/bs";
import CartItem from "./CartItem/CartItem";
const Cart = ({ setcart }) => {
  const { products,subTotal } = useContext(CartContext);
  const navigate = useNavigate();
  return (
    <>
      <div className="cart-panel">
        <div
          className="opic-layar"
          onClick={() => {
            setcart(false);
          }}
        ></div>
        <div className="cart-content">
          <div className="cart-header">
            <span className="heading">shoping cart</span>
            <span
              className="close-btn"
              onClick={() => {
                setcart(false);
              }}
            >
              <MdClose />
              <span className="text">Close</span>
            </span>
          </div>
       
          {products.length===0?
           <div className="emtycart">
            <BsCartX/>
            <span>no product in the cart</span>
            <button onClick={()=>navigate(`/`)} className="rtn-cta">return to shop</button>
          </div> :
          <>
          <div className="cartItem-container">
            {products.map((product) => (
              <CartItem product={product} />
            ))}
          </div>
          <div className="cartfooter">
            <div className="subtotal">
              <span className="text">subtotal</span>
              <span className="texttotal">RS={subTotal}</span>
            </div>
            <div className="butten">
              <butten className="chekoutcta">checkout</butten>
            </div>
          </div>
          </>
       
}
        </div>
      </div>
    </>
  );
};

export default Cart;
