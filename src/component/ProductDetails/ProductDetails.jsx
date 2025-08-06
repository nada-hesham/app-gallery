import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios"
import { useEffect, useState } from "react"
import { Circles } from "react-loader-spinner";
import { Navigate, useNavigate, useParams } from "react-router-dom";

export default function ProductDetails() {
    const[productDetails,setProductDetails]=useState(null)
    const[loading , setLoading]=useState(true)
    const[erorr,setError]=useState(false)
  const { id } = useParams(); 
const navigate = useNavigate();
 

useEffect(() => {
  if (id) {
    setLoading(true);
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        const product = res.data;
        setProductDetails(product);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(true);
        setLoading(false);
      });
  }
}, [id]);



 if(loading){
    return <div    className="flex justify-center items-center h-screen">
      
        <Circles
          height="80"
          width="80"
          color="#a800b7"
          ariaLabel="circles-loading"
          wrapperStyle={{}}
          wrapperClass=""
          visible={true}
        />
   
      </div>
  }
  if(erorr){
    return <Navigate to={"/*"}/>
  }


  return <>
 
  <div className='grid grid-cols-[1fr_2fr] gap-5 items-center container mt-9 p-4'>

<div key={productDetails.id}>
    <img src={productDetails.image} alt={productDetails.tittle} className="mt-8"/>
</div>
<div className="p-4">
<h1 className="text-purple-500 text-3xl  py-4">{productDetails.title}</h1>
<h3 className="text-fuchsia-400 text-2xl py-2">
    {productDetails.category}
</h3>
<p className="text-gray-500">
    {productDetails.description}
</p>

<div className="flex justify-between items-center py-4">
    <span className="text-fuchsia-400 text-2xl ">
    ${productDetails.price}
</span>
<span className="text-yellow-400 "> <FontAwesomeIcon icon={faStar} className="text-yellow-400 mr-1" />{productDetails.rating?.rate}</span>
</div>

<button
onClick={()=>navigate("/AllProduct")}
 className="border rounded-lg  cursor-pointer  hover:outline-4 bg-purple-500 text-white text-center 
           p-3 dark:bg-white dark:text-black">
    Back To Products
</button>
</div>

  </div>
  
  </>
}
