import { useState } from 'react';
import './App.css';
import Header from './Header';
import Products from './Products';
import Register from './Register';
import Login from './Login';
import Home from './Home';
import About from './About';
import Footer from './Footer';
import { Routes, Route } from 'react-router-dom';

function App() {
  const [search, setSearch] = useState('');

  return (
    <>
      <Header search={search} setSearch={setSearch} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/products"
          element={<Products search={search} />}
        />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      
        <Footer/>
    
    </>
  );
}

export default App;