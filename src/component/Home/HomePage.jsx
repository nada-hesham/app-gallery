import { Helmet } from "react-helmet";
import img from "../../assets/home.jpg";
import { useNavigate } from "react-router-dom";

export default function HomePage() {

    let navigate=useNavigate()
  return (
    <>
      <Helmet>
        <title>Home Page</title>
        <style>{"body { margin: 0; overflow: hidden; }"}</style>
      </Helmet>

      <div className="relative h-screen w-screen overflow-hidden">
    
        <img
          src={img}
          alt="Shopping place"
          className="w-full h-full object-cover blur-sm"
        />

     
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center px-4">
          <h2 className="text-white font-bold text-5xl mb-3 md:text-6xl lg:text-7xl">
            Welcome To Our Store
          </h2>
          <p className="text-white text-2xl py-3 lg:text-3xl md:text-4xl  mb-3 "> We hope you have what you want with us .</p>

          <button onClick={()=>navigate("/AllProduct")}
           className="border rounded-lg bg-transparent cursor-pointer  hover:outline-4 hover:bg-purple-500 text-white text-center 
           p-3 dark:bg-white dark:text-black">
               Go To Start
          </button>
        </div>
      </div>
    </>
  );
}

