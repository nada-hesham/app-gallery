import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faHeart, faStar } from "@fortawesome/free-solid-svg-icons";

import axios from "axios"
import { useEffect, useMemo, useState } from "react"
import { Helmet } from "react-helmet"
import { Circles } from "react-loader-spinner";
import NotFound from "../Loading/NotFound";
import { Link } from "react-router-dom";
import Footer from "../Footer/Footer";



export default function AllProduct() {

const [products , setProduct]=useState([])
const [loading , setLoading]=useState(true)
const [search , setSearch]=useState("")
const [sortOption, setSortOption] = useState("");


   useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await axios.get("https://fakestoreapi.com/products");
        setProduct(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
      finally{
        setLoading(false)
      }
    }

    fetchProducts();
  }, []);

  
const filteredAndSortedProducts = useMemo(() => {
  let result = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  if (sortOption === "price-low-high") {
    result.sort((a, b) => a.price - b.price);
  } else if (sortOption === "price-high-low") {
    result.sort((a, b) => b.price - a.price);
  } else if (sortOption === "name-az") {
    result.sort((a, b) => a.title.localeCompare(b.title));
  }

  return result;
}, [products, search, sortOption]);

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

  





  return <>
  <Helmet>
    <title> Products </title>
  </Helmet>


<form action="" className="flex justify-center items-center">
  <input type="search"
   className="rounded-xl border border-purple-600  mt-8 p-3 w-1/4 text-center text-gray-500 mx-auto"
   placeholder="Search Product you Need"
   value={search}
    onChange={(e) => setSearch(e.target.value)}
   />
</form>

<div className="flex justify-center mt-4">
  <select
    value={sortOption}
    onChange={(e) => setSortOption(e.target.value)}
    className="border border-purple-600 p-2 rounded-xl text-gray-600"
  >
    <option value="">Sort by</option>
    <option value="price-low-high">Price: Low to High</option>
    <option value="price-high-low">Price: High to Low</option>
    <option value="name-az">Name: A–Z</option>
  </select>
</div>





<div className="p-8 mt-5 flex justify-center">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-8 p-6">
          {filteredAndSortedProducts.length === 0 ? < ><NotFound/></>
           : (
            filteredAndSortedProducts.map((product) => (
              <Link to={`/ProductDetails/${product.id}`}>


              <div
                key={product.id}
                className="overflow-hidden relative shadow-md p-6 cursor-pointer rounded-lg hover:shadow-lg hover:scale-105 transition-transform group"
              >
             <div className="relative w-full h-40 overflow-hidden ">
  <img
    src={product.image}
    alt={product.title || "Product"}
    className="w-full h-full object-contain group-hover:scale-125 py-5"
  />
  

  <div className="absolute top-0 left-0 w-full h-full bg-black/40 flex items-center justify-center transform rotate-180  opacity-0 scale-125 transition-all duration-900 ease-in-out group-hover:opacity-100 group-hover:rotate-0 pointer-events-none">
  <div>
    <FontAwesomeIcon icon={faEye}  className="text-white text-sm"/> 
    <span className="text-white text-sm mr-2 ">View</span>
  </div>
  <div>
    <FontAwesomeIcon icon={faHeart}  className="text-white text-sm"/> 
    <span className="text-white text-sm">{product.rating.count}</span>
  </div>
  </div>
</div>


                <h3 className="text-md font-semibold mt-3 line-clamp-2 mb-3 text-center p-3">
                  {product.title.split(" ", 3).join(" ")}
                </h3>
                <div className="flex justify-between mt-3">
                  <span className="text-purple-600 font-bold">${product.price}</span>
                  <span className="text-yellow-400">
                    <FontAwesomeIcon icon={faStar} className="text-yellow-400 mr-1" />
                    {product.rating.rate}
                  </span>
                </div>
              </div>
              </Link>
            ))
          )}
        </div>
      </div>

  
 
<Footer/>
   
 
  </>
}
