import React, { useState } from "react";
import queryData from "./data";
import Navbar from "./component/NavBar";
import Status from "./component/Status";
import QueryBoard from "./component/QueryBoard";

const App = () => {
  const [columns, setColumns] = useState(queryData);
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
        Welcome! To Payledger Support Admin Dashboard
      </h2>
      <Status Query={columns} />

      <QueryBoard columns={columns} setColumns={setColumns} />
    </div>
  );
};

export default App;
