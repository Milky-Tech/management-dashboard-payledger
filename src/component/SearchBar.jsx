import { FaSearch, FaAdjust } from "react-icons/fa";

const SearchBar = () => {
  return (
    <div
      style={{
        position: "relative",
        width: "50%",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Search Icon - Positioned Inside Input (Left) */}
      <FaSearch
        size={15}
        style={{
          position: "absolute",
          left: "12px",
          color: "gray",
        }}
      />

      {/* Search Input */}
      <input
        type="search"
        placeholder="Search..."
        style={{
          width: "100%",
          padding: "20px 35px", // Space for icons
          paddingLeft: "35px", // Shift text right
          paddingRight: "35px", // Shift text left
          borderRadius: "20px",
          border: "1px solid gray",
          outline: "none",
          fontSize: "14px",
          color: "#333",
          transition: "border 0.3s",
        }}
        onFocus={(e) => (e.target.style.borderColor = "gray")}
        onBlur={(e) => (e.target.style.borderColor = "gray")}
      />

      {/* Filter Icon - Positioned Inside Input (Right) */}
      <FaAdjust
        size={15}
        style={{
          position: "absolute",
          right: "12px",
          color: "gray",
          cursor: "pointer",
        }}
      />
    </div>
  );
};

export default SearchBar;
