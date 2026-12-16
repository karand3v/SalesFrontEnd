import { Routes, Route , Navigate} from 'react-router-dom';
import Home from './components/Home.jsx';
import LoginPage from './components/LoginPage.jsx';
import Logout from './components/Logout.jsx';
import Signup from "./components/Signup.jsx"
import { useState } from 'react';
import Profile from "./components/Profile.jsx"   
import AddProducts from './components/AddProducts.jsx';
import AppLayout from './components/AppLayout.jsx';
import NewCategory from "./components/NewCategory.jsx";
const App = () => {

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const login = localStorage.getItem("isLoggedIn");
    const loginObj = login ? JSON.parse(login) : null;
    return Boolean(loginObj?.isLoggedIn);
  });


  
  return (
    <Routes>
      <Route
        path="/login" 
        element={<LoginPage isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />}
      /> 
      <Route path="/signup" element={<Signup />} />
      <Route
        element={isLoggedIn ? <AppLayout /> : <Navigate to="/login" replace />}
      > 
        <Route index element={<Home />} />
        <Route path="/addProducts" element={<AddProducts />} />
        <Route path="/newCategory" element={<NewCategory />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/logout" element={<Logout />} />
      </Route> 
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App