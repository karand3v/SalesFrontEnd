import { Routes, Route , Navigate} from 'react-router-dom';
import Home from './components/Home.jsx';
import LoginPage from './components/LoginPage.jsx';
import Logout from './components/Logout.jsx';
import Signup from "./components/Signup.jsx"
import { useState } from 'react';
import Profile from "./components/Profile.jsx"   
import AddProducts from './components/AddProducts.jsx';
const App = () => {

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const login = localStorage.getItem("isLoggedIn");
    const loginObj = login ? JSON.parse(login) : null;
    return Boolean(loginObj?.isLoggedIn);
  });


  
  return (
    <Routes>
      
      <Route path="/" element={isLoggedIn ? <Home isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} /> 
      : <Navigate to={"/login"} replace /> } /> 
      {/* <Route path="/addProducts" element={<AddProducts />} />  */} 
      <Route path="/Signup" element={<Signup />} /> 
      <Route path="/logout" element={<Logout />} /> 
      <Route path="/login" element={<LoginPage isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />} /> 
      <Route path="/Profile" element={<Profile/>} /> 
      <Route path="/Profile" element={<Profile/>} /> 
      <Route path='/AddProducts' element={<AddProducts/>}/> 
    </Routes> 
  )
}

export default App