import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="header">
      <h1>My Quiz App</h1>
      <nav>
        
          <Link to="/">Home</Link>
          <Link to="/quiz">Quiz</Link>
      </nav>
    </header>
  );
};

export default Header;