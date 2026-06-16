import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="home">
      <img
        src="https://cdn-icons-png.flaticon.com/512/3144/3144456.png"
        alt="ShopEasy"
      />

      <h1>Welcome to ShopEasy</h1>

      <h3>
        Discover amazing products,
        shop with confidence,
        and enjoy a seamless online
        shopping experience.
      </h3>

      <Link to="/register">
        <button>
          Start Shopping
        </button>
      </Link>
    </section>
  );
}

export default Home;