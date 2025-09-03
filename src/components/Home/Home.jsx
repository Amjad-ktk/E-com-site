import "./Home.scss";
import {productlist} from "../../Utils/content";
import{category} from "../../Utils/content";
import Banner from "./Banner/Banner";
import Category from "./Category/Category";
import Product from "../Products/Product/Product";
const Home = () => {
   
    return <div>
        <Banner/>
        <div className="main-container">
            <div className="layout">
        <Category  cr={category} />
        <h2>Populer products</h2>
        <div className="product" style={{display:"flex",flexWrap:"wrap",gap:"20px"}}>
    {productlist.map(prod=><Product ic={prod}/>)}</div>
            </div>
        </div>
            </div>;
};

export default Home;
