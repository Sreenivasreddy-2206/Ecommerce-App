import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="home">
      <img
        src="https://zerodha.com/static/images/landing.svg"
        alt="Zerodha"
      />

      <h1>Invest in everything</h1>

      <h3>
        Online platform to invest in stocks, derivatives,
        mutual funds, ETFs, bonds, and more.
      </h3>

      <Link to="/register">
        <button>Sign up for free</button>
      </Link>
    </section>
  );
}

export default Home;