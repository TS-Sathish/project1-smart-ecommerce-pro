import React, { useState } from "react";
import api from "../api";

export default function AdminDashboard() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setMessage("");
    setMessageType("");
    
    try {
      await api.post("/api/products", {
        name,
        price: parseFloat(price),
        image,
      });
      setMessage("Product added successfully!");
      setMessageType("success");
      setName("");
      setPrice("");
      setImage("");
    } catch (err) {
      setMessage("Failed to add product. Please check your credentials and try again.");
      setMessageType("error");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    window.location.href = "/login";
  };

  const styles = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      padding: "0"
    },
    header: {
      backgroundColor: "#ffffff",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
      padding: "20px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "40px"
    },
    headerTitle: {
      fontSize: "24px",
      fontWeight: "700",
      color: "#1a202c",
      margin: "0"
    },
    logoutButton: {
      backgroundColor: "#e53e3e",
      color: "#ffffff",
      padding: "10px 24px",
      borderRadius: "8px",
      border: "none",
      fontSize: "14px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease"
    },
    content: {
      maxWidth: "900px",
      margin: "0 auto",
      padding: "0 20px"
    },
    card: {
      backgroundColor: "#ffffff",
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
      borderRadius: "12px",
      padding: "40px",
      marginBottom: "30px"
    },
    cardTitle: {
      fontSize: "22px",
      fontWeight: "700",
      color: "#1a202c",
      marginBottom: "8px"
    },
    cardSubtitle: {
      fontSize: "14px",
      color: "#718096",
      marginBottom: "32px"
    },
    success: {
      backgroundColor: "#c6f6d5",
      color: "#2f855a",
      padding: "12px 16px",
      borderRadius: "8px",
      marginBottom: "24px",
      fontSize: "14px",
      border: "1px solid #9ae6b4",
      display: "flex",
      alignItems: "center",
      gap: "8px"
    },
    error: {
      backgroundColor: "#fed7d7",
      color: "#c53030",
      padding: "12px 16px",
      borderRadius: "8px",
      marginBottom: "24px",
      fontSize: "14px",
      border: "1px solid #fc8181",
      display: "flex",
      alignItems: "center",
      gap: "8px"
    },
    label: {
      display: "block",
      marginBottom: "8px",
      fontSize: "14px",
      fontWeight: "600",
      color: "#2d3748"
    },
    input: {
      border: "1px solid #e2e8f0",
      width: "100%",
      padding: "12px 16px",
      marginBottom: "20px",
      borderRadius: "8px",
      fontSize: "15px",
      transition: "all 0.3s ease",
      outline: "none",
      backgroundColor: "#f7fafc",
      boxSizing: "border-box"
    },
    inputGroup: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "20px",
      marginBottom: "0"
    },
    button: {
      background: "linear-gradient(135deg, #48bb78 0%, #38a169 100%)",
      color: "#ffffff",
      padding: "14px 32px",
      borderRadius: "8px",
      border: "none",
      fontSize: "16px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
      marginTop: "12px"
    },
    statsContainer: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "20px",
      marginBottom: "30px"
    },
    statCard: {
      backgroundColor: "#ffffff",
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
      borderRadius: "12px",
      padding: "24px",
      textAlign: "center"
    },
    statValue: {
      fontSize: "32px",
      fontWeight: "700",
      color: "#667eea",
      marginBottom: "8px"
    },
    statLabel: {
      fontSize: "14px",
      color: "#718096",
      fontWeight: "500"
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Admin Dashboard</h1>
        <button 
          onClick={handleLogout}
          style={styles.logoutButton}
          onMouseOver={(e) => e.target.style.backgroundColor = "#c53030"}
          onMouseOut={(e) => e.target.style.backgroundColor = "#e53e3e"}
        >
          Logout
        </button>
      </div>

      <div style={styles.content}>
        <div style={styles.statsContainer}>
          <div style={styles.statCard}>
            <div style={styles.statValue}>0</div>
            <div style={styles.statLabel}>Total Products</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>0</div>
            <div style={styles.statLabel}>Active Orders</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>$0</div>
            <div style={styles.statLabel}>Total Revenue</div>
          </div>
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Add New Product</h2>
          <p style={styles.cardSubtitle}>Fill in the product details below</p>
          
          {message && (
            <div style={messageType === "success" ? styles.success : styles.error}>
              <span>{messageType === "success" ? "✓" : "⚠"}</span>
              {message}
            </div>
          )}
          
          <div>
            <label style={styles.label}>Product Name</label>
            <input
              style={styles.input}
              value={name}
              onChange={(e) => setName(e.target.value)}
              onFocus={(e) => e.target.style.borderColor = "#667eea"}
              onBlur={(e) => e.target.style.borderColor = "#e2e8f0"}
              placeholder="Enter product name"
              required
            />
            
            <div style={styles.inputGroup}>
              <div>
                <label style={styles.label}>Price</label>
                <input
                  type="number"
                  step="0.01"
                  style={styles.input}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  onFocus={(e) => e.target.style.borderColor = "#667eea"}
                  onBlur={(e) => e.target.style.borderColor = "#e2e8f0"}
                  placeholder="0.00"
                  required
                />
              </div>
              <div>
                <label style={styles.label}>Image URL</label>
                <input
                  style={styles.input}
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  onFocus={(e) => e.target.style.borderColor = "#667eea"}
                  onBlur={(e) => e.target.style.borderColor = "#e2e8f0"}
                  placeholder="https://..."
                  required
                />
              </div>
            </div>
            
            <button 
              type="button"
              onClick={handleAddProduct}
              style={styles.button}
              onMouseOver={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 8px 20px rgba(72, 187, 120, 0.4)";
              }}
              onMouseOut={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "none";
              }}
            >
              Add Product
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}