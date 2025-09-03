import "./Category.scss";
import Subcategory from "./Subcategory";

const Category = ({cr}) => {
       return (
        <>
           <div className="shope-by-category">
            <h2 className="a1">categories</h2>
            <div className="categories">
                {cr.map((item,index)=>(
                    <Subcategory
                    key={index}
                    iv={item}
                    />
                ))}
                </div>
           </div>
        </>
    );
};

export default Category;
