import { createContext, useContext, useEffect, useState } from "react";

const UsersContext = createContext();

const UsersProvider = ({ children }) => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:8000/users");
      const data = await res.json();
      setUsers(data);
    } catch {
      alert("error fecth users data...");
    }
  };
  useEffect(() => {
    fetchUsers();
  }, []);
  return (
    <UsersContext.Provider value={{ users }}>{children}</UsersContext.Provider>
  );
};

const useUsers = () => {
  const ucontext = useContext(UsersContext);
  if (ucontext === undefined) throw new Error("Usage outside the UsersContext");
  return ucontext;
};

export { useUsers, UsersProvider };
