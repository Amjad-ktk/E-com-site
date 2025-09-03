import React from 'react'
import { useNavigate } from "react-router-dom";
const Subcategory = ({iv}) => {
    const navigate=useNavigate();
  return (
   <>
      <div  className="category" onClick={()=>navigate(`category/${iv.name}`)}>
          <img  src={iv.img} alt="" />
                  </div> 
   </>
  )
}

export default Subcategory