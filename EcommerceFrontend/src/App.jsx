import { useState } from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';

import Header from './Header';
import Footer from './Footer';
import Home from './Home';
import About from './About';
import Products from './Products';
import Register from './Register';
import Login from './Login';

function App() {
  const [search, setSearch] = useState('');

  return (
    <>
      <Header
        search={search}
        setSearch={setSearch}
      />

      <main>
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/products"
            element={
              <Products search={search} />
            }
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/login"
            element={<Login />}
          />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;