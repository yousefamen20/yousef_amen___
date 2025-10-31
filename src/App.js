import React from "react";

function App() {
  return (
    <div
      style={{
        backgroundColor: "#f4f6f8",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          textAlign: "center",
          width: "300px",
        }}
      >
        <img
      src="https://i.pinimg.com/736x/61/4b/0d/614b0dcfd1ebc88f3273a66d9b8b9f6b.jpg"
      alt="profile"
      style={{
      width: "120px",
      height: "120px",
      borderRadius: "50%",
      objectFit: "cover",
      marginBottom: "20px",
  }}
/>

        <h2 style={{ margin: "10px 0" }}>Yousef Amen</h2>
        <p style={{ color: "#555", marginBottom: "20px" }}>
          Software Engineering Student 
        </p>
        <button
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Contact Me
        </button>
      </div>
    </div>
  );
}

export default App;
