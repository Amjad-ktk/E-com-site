import { MdClose } from "react-icons/md";
import prod from "../../../assets/products/earbuds-prod-1.webp";
import "./Search.scss";
import { useState } from "react";
import { productlist } from "../../../Utils/content";
import { useNavigate } from "react-router-dom";
const Search = ({ setshowsearch }) => {
  const [query,setQuery]=useState("");
  const handleChange=(e)=>{
    setQuery(e.target.value)
  }
  const navigate= useNavigate();
  return (
    <>
      <div className="searchmodel">
        <div className="searchfeild">
          <input onChange={handleChange} type="text" autoFocus placeholder="search for products" />
          <MdClose
            onClick={() => {
              setshowsearch(false);
            }}
          />
        </div>
        <div className="search-result-content" >
          <div className="searchresult" >
          
            {query.length!==0 && productlist.filter(product=>product.name.toLowerCase().includes(query.toLowerCase())).map(product=> <div key={product.id}  className="searchresultitem"  onClick={()=>{navigate(`/product/${product.id}`)
           setshowsearch(false);}}>
              <div className="img-container">
                <img src={product.img} alt={product.name} />
              </div>
              <div className="prod-detail">
                <span className="Name">{product.name}</span>
                <span className="dis">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur ipsa nam amet, modi accusantium itaque aspernatur, sit odit mollitia veniam laboriosam voluptate, tempora iste!</span>

              </div>
            </div>)}
           
          </div>
        </div>
      </div>
    </>
  );
};

export default Search;
