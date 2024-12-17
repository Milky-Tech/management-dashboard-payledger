import React from "react";

function NavBar() {
  return (
    <div
      style={{
        width: "100%",
        background: "#2B3FB8",
        height: "50px",
        display: "flex",
        justifyContent: "space-between",
        color: "white",
        paddingBottom: "10px",
      }}
    >
      <img
        style={{
          width: "150px",
          height: "80px",
          background: "#2B3FB8",
          borderBottomRightRadius: "40px",
        }}
        className="brand-logo"
        src="https://mypayledger.io/static/media/dark-theme-logo.2f6e41c6269bd804d149.png"
        alt="payledger-logo"
      />
      <h2
        style={{
          fontFamily: "sans-serif",

          fontWeight: 600,
        }}
      >
        Support Admin Dashoard
      </h2>

      <button
        style={{
          background: "#FC8908",
          borderRadius: "20px",
          color: "white",
          fontWeight: "500",
          border: "0px",
          margin: "10px",
          padding: "5px",
        }}
      >
        Log Out
      </button>
    </div>
  );
}

export default NavBar;
