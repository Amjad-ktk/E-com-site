import Products from "../../Products/Products"
import {productlist} from "../../../Utils/content"
import Product from "../../Products/Product/Product";
const RelatedProducts = ({cat}) => {
    return <div className="releated-product">
        <h2>Related product</h2>
       <div className="product" style={{display:"flex",flexWrap:"wrap",gap:"20px"}}>
                {
                   productlist.filter(item=>item.cat===cat).map(item=><Product ic={item}/>)
                }
            </div>
    </div>;
};

export default RelatedProducts;
