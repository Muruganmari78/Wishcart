import React, { useState } from "react";
import { Link } from "react-router-dom";


const Navbar = ({ cart }) => {
  const cartCount = cart?.length || 0;
  const [open, setOpen] = useState(false);

  return (
    <nav style={styles.navbar}>
      <h2 style={styles.logo}>Wish Cart</h2>

      <ul style={styles.navLinks}>
        <li><Link to="/" style={styles.link}>Home</Link></li>
        <li><Link to="/orders" style={styles.link}>My Orders</Link></li>

        
        <li
          style={styles.dropdown}
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <span style={styles.link}>Admin ▾</span>

          {open && (
            <ul style={styles.dropdownMenu}>
              <li><Link to="/admin/dashboard" style={styles.dropdownLink}>Dashboard</Link></li>
            </ul>
          )}
        </li>

      
        <li style={{ position: "relative" }}>
          <Link to="/cart" style={styles.link}>
            🛒 My Cart
          </Link>

          {cartCount > 0 && <span style={styles.badge}>{cartCount}</span>}
        </li>
      </ul>
    </nav>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#282c34",
  },
  logo: {
    color: "#fff",
    margin: 0,
  },
  navLinks: {
    listStyle: "none",
    display: "flex",
    gap: "25px",
    margin: 0,
    alignItems: "center",
  },
  link: {
    textDecoration: "none",
    color: "#fff",
    fontSize: "18px",
    cursor: "pointer",
  },

  
  badge: {
    position: "absolute",
    top: "-8px",
    right: "-12px",
    background: "#ff3b30",
    color: "white",
    padding: "2px 7px",
    borderRadius: "50%",
    fontSize: "12px",
    fontWeight: "bold",
  },


  dropdown: {
    position: "relative",
  },
  dropdownMenu: {
    position: "absolute",
    top: "30px",
    right: 0,
    background: "#333",
    borderRadius: "5px",
    padding: "10px 0",
    listStyle: "none",
    minWidth: "160px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
    zIndex: 10,
  },
  dropdownLink: {
    display: "block",
    padding: "8px 16px",
    textDecoration: "none",
    color: "#fff",
    fontSize: "16px",
  },
};

export default Navbar;
