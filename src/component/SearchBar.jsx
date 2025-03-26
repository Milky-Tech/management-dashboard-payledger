import { FaSearch, FaAdjust } from "react-icons/fa";

const SearchBar = () => {
  return (
    <div
      style={{
        position: "relative",
        width: "55%",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Search Icon - Positioned Inside Input (Left) */}
      <svg
        style={{ position: "absolute", left: "12px" }}
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
          stroke="#797979"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M22 22L20 20"
          stroke="#797979"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>

      {/* Search Input */}
      <input
        type="search"
        placeholder="Search..."
        style={{
          width: "100%",
          padding: "15px 40px", // Space for icons
          paddingLeft: "35px", // Shift text right
          paddingRight: "35px", // Shift text left
          borderRadius: "50px",
          border: "1px solid gray",
          outline: "none",
          fontSize: "20px",
          color: "#333",
          transition: "border 0.3s",
        }}
        onFocus={(e) => (e.target.style.borderColor = "gray")}
        onBlur={(e) => (e.target.style.borderColor = "gray")}
      />

      {/* Filter Icon - Positioned Inside Input (Right) */}
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", right: "12px" }}
      >
        <path
          d="M22 5L11 5"
          stroke="#292D32"
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M7 5H2"
          stroke="#292D32"
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M22 12H17"
          stroke="#292D32"
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M13 12H2"
          stroke="#292D32"
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M22 19H11"
          stroke="#292D32"
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M7 19H2"
          stroke="#292D32"
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M11 21V17"
          stroke="#292D32"
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M11 7V3"
          stroke="#292D32"
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M13 14V10"
          stroke="#292D32"
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>
  );
};

export default SearchBar;
