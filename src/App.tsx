import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Profile from "./components/Profile";

function App() {
  return (
    
    <BrowserRouter>
    <nav>
        <Link to="/">Home</Link> 
        <span> | </span>
        <Link to="/profile">Profile</Link> 
       
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile/>} />
       
      </Routes>
    </BrowserRouter>
  );

}

export default App;
