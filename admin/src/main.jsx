import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import AddItems from './components/AddItems/AddItems.jsx';
import ListItems from './components/ListItems/ListItems.jsx';
import Orders from './components/Orders/Orders.jsx';
import App from './App.jsx'
import Login from './components/Login/Login.jsx';
import { ItemProvider } from './context/context.jsx';
import { OrderProvider } from './context/OrderContext.jsx';

const router = createBrowserRouter([
  {
     path:"/",
    element:<App/>,
    children:[
      {path:"/additems",element:<AddItems></AddItems>},
      {path:"/login",element:<Login></Login>},

      {path:"/listitems",element:<ListItems></ListItems>},
      {path:"/orders",element:<Orders></Orders>},
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ItemProvider>
      <OrderProvider>
   <RouterProvider router ={router}></RouterProvider>
   </OrderProvider>
   </ItemProvider>
  </StrictMode>,
)
