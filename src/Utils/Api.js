import axios from "axios";
const params={
    headers:{
        authorization: "bearer" + process.env.REACT_APP_STRIPE_APP_KEY
    },
}

 export const FetchDataFromApi = async (url) =>{
    try{
        const { data } =await axios.get( process.env.REACT_APP_DEV_URL + url ,params);
        return data;
    }
    catch(error){
   console.log(error)
   return error;
    }
}