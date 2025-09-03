import { useState,useEffect,useContext } from "react";
import { useNavigate } from "react-router-dom/dist";
import { TbSearch} from "react-icons/tb";
import {CgShoppingCart} from "react-icons/cg"
import {AiOutlineHeart} from "react-icons/ai"
import Search from './Search/Search';
import Cart from '../Cart/Cart'
import "./Header.scss";
import { CartContext } from "../../Utils/Context";
import "./Header.scss";
const Header = () => {
    const {cartCount}=useContext(CartContext);
    const [scroll,setscroll] =useState(false);
    const[showsearch,setshowsearch]=useState(false);
    const [cart,setcart] =useState(false);
    const handlescroll=()=>{
        const offset=window.scrollY;
        if(offset>200){
            setscroll(true)
        }else{
            setscroll(false)
        }
    }
useEffect(()=>{
   window.addEventListener('scroll',handlescroll)
},[])
const navigate = useNavigate();
    return (
    <><header className={`main-header ${scroll? "sticky-header":" "}`}>
        <div className="header-content">
         <ul className="left">
            <li onClick={()=>navigate(`/`)} >home</li>
            {/* <li>about</li> */}
            <li>CONTECT us</li>
         </ul>
         <div className="center">AMJADSTORE</div>
         <div className="right">
            <TbSearch  onClick={()=>{setshowsearch(true)}}/>
            <AiOutlineHeart/>
            <span className="cart-icon" onClick={()=>{setcart(true)}} onDoubleClick={()=>{setcart(false)}}>
                 <CgShoppingCart />
                <span>{cartCount}</span>
            </span>
         </div>
        </div>
    </header>
   {cart && <Cart setcart={setcart} />}
   {showsearch && <Search setshowsearch={setshowsearch}/>}
    </>
    );
};

export default Header;
