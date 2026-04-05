import '../../../src/components/Navbar/Navbar.css'
import logo from '../../assets/logo.png';
import { FaSearch } from "react-icons/fa";

function Navbar() {
  return (
    <header className="navbar">
      {/* <img className='logo' src={logo} alt="logo" /> */}
      <div className="logo-text">
        <span className="black">make</span>
        <span className="gold">your</span>
        <span className="blue">jewellery</span>
      </div>
      <div className="search-box">
  <input type="text" placeholder="Search jewellery" />
  <FaSearch className="search-icon" />
</div>
      <nav>
        <a href="#">Home</a>
        <a href="#about">About</a>
        <a href="#collections">Collections</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Navbar;