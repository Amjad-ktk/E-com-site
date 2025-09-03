import "./Product.scss";
import { useNavigate } from "react-router-dom";

const Product = ({ic}) => {
    const navigate=useNavigate();
    return (
        <>
        <div className="produict-cart" onClick={()=>navigate(`/product/${ic.id}`)}>
            <div className="thumbnail">
                <img src={ic.img} alt="" />
            </div>
            <div className="product-detail">
                <span className="name">{ic.name}</span>
                <span className="price">&#8360;{ic.price}</span>
            </div>
        </div>
        </>
    );

};

export default Product;
