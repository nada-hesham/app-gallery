import '@fortawesome/react-fontawesome'
import './App.css'
import AllProduct from './component/Product/AllProduct'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './component/Layout/Layout'
import HomePage from './component/Home/HomePage'
import NotFound from './component/Loading/NotFound'
import ProductDetails from './component/ProductDetails/ProductDetails'


function App() {


  let router=createBrowserRouter([
    {path:"" , element:<Layout/> , 
      children:[
      {path: "", element:<HomePage/>},
      {path:"AllProduct" , element:<AllProduct/>},
      {path:"ProductDetails/:id" , element:<ProductDetails/>},
     
      {path:"*" , element:<NotFound/>}
  ]}
    ])



  return <>

  <RouterProvider router={router}/>


  </>
 
}

export default App
