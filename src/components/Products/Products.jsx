import "./Products.scss";
import Product from "./Product/Product";
import { useParams } from "react-router-dom";
const Products = ({innerpage,handleText,product}) => {
    const param =useParams()
    return(
        <>
        <div className="product-container">
           { !innerpage&& <div className="sec-heading">{handleText}</div>}
            <div className="product">
                {
                   product.filter(item=>item.cat===param.id).map(item=><Product ic={item}/>)
                }
            </div>
        </div>
        </>
    );
};

export default Products;
