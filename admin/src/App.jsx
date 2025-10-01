
import './App.css'
import Header from './components/Header/Header'
import Navbar from './components/Navbar/Navbar'
import {Outlet} from "react-router-dom"
function App() {
  

  return (
    <>
    <div className="header">
       <Header></Header>
    </div>
      <div className="navigation">
          <Navbar></Navbar>
          <hr />
          <Outlet></Outlet>
      </div>
     
    </>
  )
}

export default App
