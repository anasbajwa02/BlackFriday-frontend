import './App.css'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Header from './components/header/Header'
import Footer from './components/footer/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import MyAccount from './pages/MyAccount'
import Page404 from './pages/Page404'


function App() {
  

  return (
    <>
        
    <BrowserRouter>
     {/* <Header></Header> */}
     
     <Routes>
       <Route path="/" element={<Home></Home>} ></Route>
        <Route path="/shop" element={<Shop></Shop>} ></Route>
        <Route path="/about" element={<About></About>} ></Route>
        <Route path="/contact" element={<Contact></Contact>} ></Route>
        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="/register" element={<Login></Login>}></Route>
        <Route path="/logout" element={<Login></Login>}></Route>
        <Route path="/myaccount" element={<MyAccount></MyAccount>}></Route>

        <Route path='/product' element={<Product/>}>
        <Route path=':productId' element={<Product/>}></Route>
        </Route>

        <Route path='/cart' element={<Cart/>}></Route>
        <Route path='/checkout' element={<Checkout/>}></Route>
        <Route path="/*" element={<Page404></Page404>}></Route>
     </Routes>
      



      
      <Footer></Footer>
    </BrowserRouter>
     
    </>
  )
}

export default App
