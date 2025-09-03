import "./SingleProduct.scss";
import RelatedProduct from "./RelatedProducts/RelatedProducts";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPinterest,
  FaCartPlus,
} from "react-icons/fa";
import { useContext, useEffect } from "react";
import { CartContext } from "../../Utils/Context";
import { productlist } from "../../Utils/content";
import { useParams } from "react-router-dom";
import { useState } from "react";
const SingleProduct = () => {
  const {addToCart}=useContext(CartContext)
  const handleclick= ()=>{
    addToCart(currentProduct,quantity)
  }
  const [quantity,setQuantity]=useState(1);
  const param =useParams();
  const currentProduct= productlist.find(product=>product.id==param.id)
  useEffect(()=>{
window.scrollTo(0,0);
  },[currentProduct])
  const handleSub=()=>{
    if(quantity>1){
      setQuantity(quantity-1)
    }else{
      return
    }
  }
  const handleAdd=()=>{
    setQuantity(quantity+1)
  }
  return (
    <>
      <div className="single-roduct-maincontent">
        <div className="layout">
          <div className="single-prod-page">
            <div className="left">
              <img src={currentProduct.img} alt={currentProduct.name} />
            </div>
            <div className="right">
              <span className="name">{currentProduct.name}</span>
              <span>PRICE</span>
              <span className="price">RS{currentProduct.price}</span>
              <span className="desc">Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus, delectus sequi eius nesciunt voluptate dicta. Dicta tempore maxime, iste obcaecati nesciunt id voluptates odio?</span>
              <div className="cart-btn">
                <div className="qbtn">
                  <span onClick={handleSub}>-</span>
                  <span>{quantity}</span>
                  <span onClick={handleAdd}>+</span>
                </div>
                <button className="add-to-cart" onClick={handleclick}>
                  <FaCartPlus size={20} />
                  ADD TO CRT
                </button>
              </div>
              <span className="divider" />
              <div className="info-items">
                <span className="text-bold">
                    category
                <span>{currentProduct.cat}</span>
                </span>
                <span className="text-bold">
                    share
                <span className="social-icons">
                    <FaFacebookF size={16}/>
                    <FaTwitter size={16}/>
                    <FaInstagram size={16}/>
                    <FaLinkedinIn size={16}/>
                    <FaPinterest size={16}/> </span>
                    </span>
              </div>
            </div>
          </div>
          <RelatedProduct cat={currentProduct.cat}/>
        </div>
      </div>
    </>
  );
};

export default SingleProduct;
