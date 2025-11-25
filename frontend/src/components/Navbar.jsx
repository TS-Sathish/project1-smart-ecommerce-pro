import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const token = localStorage.getItem("authToken");
  const [activeLink, setActiveLink] = useState(window.location.pathname);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    window.location.href = "/";
  };

  const styles = {
    nav: {
      backgroundColor: "#ffffff",
      boxShadow: "0 2px 10px rgba(0, 0, 0, 0.08)",
      padding: "16px 48px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      position: "sticky",
      top: "0",
      zIndex: "1000",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    },
    logo: {
      fontSize: "26px",
      fontWeight: "700",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
      textDecoration: "none",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      transition: "transform 0.3s ease"
    },
    logoIcon: {
      fontSize: "28px"
    },
    navLinks: {
      display: "flex",
      gap: "32px",
      alignItems: "center"
    },
    link: {
      color: "#4a5568",
      textDecoration: "none",
      fontSize: "15px",
      fontWeight: "500",
      transition: "all 0.3s ease",
      position: "relative",
      padding: "8px 0"
    },
    activeLink: {
      color: "#667eea",
      fontWeight: "600"
    },
    linkUnderline: {
      position: "absolute",
      bottom: "0",
      left: "0",
      width: "100%",
      height: "2px",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      transform: "scaleX(0)",
      transition: "transform 0.3s ease"
    },
    activeLinkUnderline: {
      transform: "scaleX(1)"
    },
    buttonGroup: {
      display: "flex",
      gap: "12px",
      alignItems: "center"
    },
    logoutButton: {
      background: "linear-gradient(135deg, #fc8181 0%, #e53e3e 100%)",
      color: "#ffffff",
      padding: "10px 24px",
      borderRadius: "8px",
      border: "none",
      fontSize: "14px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
      textDecoration: "none"
    },
    loginButton: {
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      color: "#ffffff",
      padding: "10px 24px",
      borderRadius: "8px",
      fontSize: "14px",
      fontWeight: "600",
      textDecoration: "none",
      transition: "all 0.3s ease",
      display: "inline-block"
    },
    divider: {
      width: "1px",
      height: "24px",
      backgroundColor: "#e2e8f0"
    }
  };

  const NavLink = ({ to, children }) => {
    const isActive = activeLink === to;
    
    return (
      <Link
        to={to}
        style={{
          ...styles.link,
          ...(isActive ? styles.activeLink : {})
        }}
        onClick={() => setActiveLink(to)}
        onMouseOver={(e) => {
          if (!isActive) {
            e.currentTarget.style.color = "#667eea";
          }
          const underline = e.currentTarget.querySelector('.underline');
          if (underline) underline.style.transform = "scaleX(1)";
        }}
        onMouseOut={(e) => {
          if (!isActive) {
            e.currentTarget.style.color = "#4a5568";
          }
          const underline = e.currentTarget.querySelector('.underline');
          if (underline && !isActive) underline.style.transform = "scaleX(0)";
        }}
      >
        {children}
        <div 
          className="underline"
          style={{
            ...styles.linkUnderline,
            ...(isActive ? styles.activeLinkUnderline : {})
          }}
        />
      </Link>
    );
  };

  return (
    <nav style={styles.nav}>
      <Link 
        to="/" 
        style={styles.logo}
        onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
        onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
      >
        <span style={styles.logoIcon}>🛍</span>
        <span>SmartShop</span>
      </Link>
      
      <div style={styles.navLinks}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/admin">Admin</NavLink>
        
        <div style={styles.divider} />
        
        <div style={styles.buttonGroup}>
          {token ? (
            <button
              onClick={handleLogout}
              style={styles.logoutButton}
              onMouseOver={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 16px rgba(229, 62, 62, 0.4)";
              }}
              onMouseOut={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "none";
              }}
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              style={styles.loginButton}
              onMouseOver={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 16px rgba(102, 126, 234, 0.4)";
              }}
              onMouseOut={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "none";
              }}
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}