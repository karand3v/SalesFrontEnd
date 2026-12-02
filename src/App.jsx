import Home from './components/Home.jsx';
import LoginPage from './components/LoginPage.jsx';
import { useState } from 'react';
const App = () => {

  const [ isLoggedIn , setIsLoggedIn ] = useState(false);
  return (
    <div>
      {isLoggedIn ? <Home isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} /> : <LoginPage isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />}
    </div>
  )
}

export default App