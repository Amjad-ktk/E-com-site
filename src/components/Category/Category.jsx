import "./Category.scss";
import { useNavigate } from "react-router-dom";
import Product from "../Products/Products";
import {productlist} from "../../Utils/content";
import {category} from "../../Utils/content";
const Category = ({iv}) => {
    const handleNavigation = () => {
        window.location.href = '/product/1'; // Change the URL to the desired path
      };
    return (
        <>
        <div className="caregory-main-content">
            <div className="layout">
                <div className="category-title">
                 CATEGORY
                </div>
               <Product product={productlist} innerpage={true} />
            </div>
        </div>
        </>
    );
};

export default Category;
