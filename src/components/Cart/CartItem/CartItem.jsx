import { MdClose } from "react-icons/md";
import { useContext } from "react";
import { CartContext } from "../../../Utils/Context";
import "./CartItem.scss";
const CartItem = ({product}) => {
  const {removeFromCart,increment,decrement}=useContext(CartContext)
  const handleSub=()=>{
   decrement(product)
  }
  const handleAdd=()=>{
   increment(product)
  }
  const handleRemove=()=>{
    removeFromCart(product)
  }
  return (
    <>
      <div className="cartproducts">
        <div className="cartproduct">
          <div className="img-container">
            <img src={product.img} alt="" />
          </div>
          <div className="prod-detail">
            <MdClose  onClick={handleRemove} className="closebtn" />
            <span className="Name">{product.name}</span>
            <div className="quantity-buttens">
              <span onClick={handleSub}>-</span>
              <span>{product.quantity}</span>
              <span onClick={handleAdd}>+</span>
            </div>
            <div className="text">
              <span>{product.quantity}</span>
              <span>x</span>
              
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartItem;
