import React from "react";
import QueryBoard from "./component/QueryBoard";
import queryData from "./data";
import Navbar from "./component/NavBar";
import Status from "./component/Status";

const App = () => {
  return (
    <div style={{ background: "#07114F", justifyContent: "center" }}>
      <Navbar></Navbar>
      <h2
        style={{
          marginTop: "100px",
          color: "#fff",
          marginLeft: "50px",
        }}
      >
        Welcome Back! To Payledger Support Dashboard
      </h2>
      <Status Query={queryData} />
      <QueryBoard data={queryData} />
    </div>
  );
};

export default App;
