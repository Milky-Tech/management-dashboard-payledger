import React from "react";
import { Outlet } from "react-router-dom";

const Support = () => {
  return (
    <div
      style={{
        padding: "0px",
        backgroundColor: "#f7f7f7",
      }}
    >
      <Outlet />
    </div>
  );
};

export default Support;
