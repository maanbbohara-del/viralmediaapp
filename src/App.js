import Nav from "./Comp/Nav/Nav";
import "./app.css";
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from "./Comp/Home/Home";
import About from "./Comp/About/About";
import Contact from "./Comp/Contact/Contact";

function App() {
  return (
    <div>
      <BrowserRouter>
      <Nav />
      <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/product' element={<h1>product page</h1>} />
      <Route path='/influencers' element={<h1>influencers page</h1>} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/about' element={<About />} />
      </Routes>
      </BrowserRouter>
      
    </div>
  );
}

export default App;
