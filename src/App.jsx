import { Routes, Route } from 'react-router-dom';
import Home from './components/Home.jsx';
import LoginPage from './components/LoginPage.jsx';
import Logout from './components/Logout.jsx';
import Signup from "./components/Signup.jsx"
import { useEffect, useState } from 'react';
// import AddProducts from './components/AddProducts.jsx';
const App = () => {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  

  useEffect(() =>{
    const login = localStorage.getItem("isLoggedIn");
    console.log(login);
    if( login == 'yes' ){
      setIsLoggedIn(true);
    }
  } , []);


  
  return (
    <Routes>
      <Route path="/" element={isLoggedIn ? <Home isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} /> 
      : <LoginPage isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />} />
      {/* <Route path="/addProducts" element={<AddProducts />} />  */}
      <Route path="/Signup" element={<Signup />} />
      <Route path="/logout" element={<Logout />} />
      <Route path="/login" element={<LoginPage isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />} />
      {/* <Route path='/AddProduct' element={<AddProduct/>}/> */}
    </Routes>
  )
}

export default App