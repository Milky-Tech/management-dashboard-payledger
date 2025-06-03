import React from "react";
import NavBar from "../component/NavBar";
import { Outlet } from "react-router-dom";
import SignInOverlay from "../component/SignInOverlay";
import SearchBar from "../component/SearchBar";
import { useAuth } from "../context/AuthContext";

const CSAdminDashboard = () => {
  const { admin } = useAuth();

  return (
    <div
      style={{
        display: "flex",
        height: "982px",
        width: "100%",
        backgroundColor: "#f7f7f7",
      }}
    >
      <SignInOverlay />

      {/* <Nav/> */}
      <NavBar />
      {/* Main Content */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          width: "calc(100vw - 280px)",
        }}
      >
        {/* Top Bar */}
        <header
          style={{
            backgroundColor: "white",
            padding: "20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 1px 2px #B2ABAB",
          }}
        >
          <SearchBar />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              width: "25%",
              justifyContent: "space-around",
            }}
          >
            {/* Notification Bell with Count Badge */}
            <div style={{ position: "relative" }}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M33.6507 23.4333L31.7673 20.3C31.3507 19.6166 30.984 18.3 30.984 17.5V14.3833C30.984 8.33329 26.0673 3.41663 20.034 3.41663C13.984 3.43329 9.06733 8.33329 9.06733 14.3833V17.4833C9.06733 18.2833 8.70066 19.6 8.30066 20.2833L6.41733 23.4166C5.70066 24.6333 5.534 26.0166 5.984 27.2166C6.434 28.4333 7.45066 29.4 8.784 29.8333C10.584 30.4333 12.4007 30.8666 14.2507 31.1833C14.434 31.2166 14.6173 31.2333 14.8007 31.2666C15.034 31.3 15.284 31.3333 15.534 31.3666C15.9673 31.4333 16.4007 31.4833 16.8507 31.5166C17.9007 31.6166 18.9673 31.6666 20.034 31.6666C21.084 31.6666 22.134 31.6166 23.1673 31.5166C23.5507 31.4833 23.934 31.45 24.3007 31.4C24.6007 31.3666 24.9007 31.3333 25.2007 31.2833C25.384 31.2666 25.5673 31.2333 25.7507 31.2C27.6173 30.9 29.4673 30.4333 31.2673 29.8333C32.5507 29.4 33.534 28.4333 34.0007 27.2C34.4673 25.95 34.334 24.5833 33.6507 23.4333ZM21.2507 16.6666C21.2507 17.3666 20.684 17.9333 19.984 17.9333C19.284 17.9333 18.7173 17.3666 18.7173 16.6666V11.5C18.7173 10.8 19.284 10.2333 19.984 10.2333C20.684 10.2333 21.2507 10.8 21.2507 11.5V16.6666Z"
                  fill="#292D32"
                />
                <path
                  d="M24.7174 33.35C24.0174 35.2833 22.1674 36.6666 20.0008 36.6666C18.6841 36.6666 17.3841 36.1333 16.4674 35.1833C15.9341 34.6833 15.5341 34.0166 15.3008 33.3333C15.5174 33.3666 15.7341 33.3833 15.9674 33.4166C16.3508 33.4666 16.7508 33.5166 17.1508 33.55C18.1008 33.6333 19.0674 33.6833 20.0341 33.6833C20.9841 33.6833 21.9341 33.6333 22.8674 33.55C23.2174 33.5166 23.5674 33.5 23.9008 33.45C24.1674 33.4166 24.4341 33.3833 24.7174 33.35Z"
                  fill="#292D32"
                />
              </svg>

              {6 > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-5px",
                    right: "-5px",
                    backgroundColor: "red",
                    color: "white",
                    fontSize: "12px",
                    fontWeight: "bold",
                    borderRadius: "50%",
                    width: "18px",
                    height: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {"6"}
                </span>
              )}
            </div>

            {/* Settings Icon */}
            <svg
              width="24"
              height="24"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M33.4987 15.3667C30.482 15.3667 29.2487 13.2333 30.7487 10.6167C31.6154 9.1 31.0987 7.16666 29.582 6.3L26.6987 4.65C25.382 3.86666 23.682 4.33333 22.8987 5.65L22.7154 5.96666C21.2154 8.58333 18.7487 8.58333 17.232 5.96666L17.0487 5.65C16.2987 4.33333 14.5987 3.86666 13.282 4.65L10.3987 6.3C8.88203 7.16666 8.36536 9.11666 9.23203 10.6333C10.7487 13.2333 9.51536 15.3667 6.4987 15.3667C4.76536 15.3667 3.33203 16.7833 3.33203 18.5333V21.4667C3.33203 23.2 4.7487 24.6333 6.4987 24.6333C9.51536 24.6333 10.7487 26.7667 9.23203 29.3833C8.36536 30.9 8.88203 32.8333 10.3987 33.7L13.282 35.35C14.5987 36.1333 16.2987 35.6667 17.082 34.35L17.2654 34.0333C18.7654 31.4167 21.232 31.4167 22.7487 34.0333L22.932 34.35C23.7154 35.6667 25.4154 36.1333 26.732 35.35L29.6154 33.7C31.132 32.8333 31.6487 30.8833 30.782 29.3833C29.2654 26.7667 30.4987 24.6333 33.5154 24.6333C35.2487 24.6333 36.682 23.2167 36.682 21.4667V18.5333C36.6654 16.8 35.2487 15.3667 33.4987 15.3667ZM19.9987 25.4167C17.0154 25.4167 14.582 22.9833 14.582 20C14.582 17.0167 17.0154 14.5833 19.9987 14.5833C22.982 14.5833 25.4154 17.0167 25.4154 20C25.4154 22.9833 22.982 25.4167 19.9987 25.4167Z"
                fill="#292D32"
              />
            </svg>

            {/* Profile Section */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {/* Profile Picture */}
              <img
                src={
                  "https://mypayledger.io/static/media/live-chat-avatar.65d12a788c4254c6b34e.png"
                }
                alt="Profile"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid #ddd",
                }}
              />

              <div>
                <span
                  style={{
                    fontWeight: "bold",
                    fontSize: "14px",
                    color: "#333",
                  }}
                >
                  {admin?.username}
                </span>
                <br />
                <span style={{ fontSize: "12px", color: "gray" }}>
                  {admin?.role}
                </span>
              </div>
            </div>
          </div>
        </header>

        <div
          style={{
            overflowY: "scroll",
            scrollbarWidth: "none",
          }}
        >
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default CSAdminDashboard;
