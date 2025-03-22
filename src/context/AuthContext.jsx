import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";

const BASEURL = "http://localhost:8000";
const AuthContext = createContext();

const initialState = { admin: null, isAuthenticated: false };
function reducer(state, action) {
  switch (action.type) {
    case "login":
      return { ...state, admin: action.payload, isAuthenticated: true };
    case "logout":
      return { ...state, admin: null, isAuthenticated: false };
    default:
      throw new Error("Unknown action");
  }
}

function AuthProvider({ children }) {
  const [admins, setAdmins] = useState([]);
  const [loginMsg, setLoginMsg] = useState("");

  async function fetchAdmins() {
    try {
      const res = await fetch(`${BASEURL}/admin`);
      const data = await res.json();
      setAdmins(data);
    } catch {
      alert("there was an error loading admins data...");
    }
  }
  useEffect(() => {
    fetchAdmins();
  }, []);

  const [{ admin, isAuthenticated }, dispatch] = useReducer(
    reducer,
    initialState
  );
  function login(email, password) {
    const admin = admins.find(
      (u) => email === u.email && password === u.password
    );

    if (admin) {
      dispatch({ type: "login", payload: admin });
      setLoginMsg("");
    } else setLoginMsg("Incorrect details. Please check again.");
  }

  function logout() {
    dispatch({ type: "logout" });
  }

  return (
    <AuthContext.Provider
      value={{
        admin,
        isAuthenticated,
        login,
        logout,
        loginMsg,
        fetchAdmins,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined)
    throw new Error("AuthContext was used outside AuthProvider");
  return context;
}

export { AuthProvider, useAuth };
