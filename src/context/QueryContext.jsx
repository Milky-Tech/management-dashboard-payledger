import { useContext, useEffect, useState, createContext } from "react";

const QueryContext = createContext();
const BASEURL = "http://localhost:8000";

const QueryProvider = ({ children }) => {
  const [queries, setQueries] = useState({});
  const fetchQueries = async () => {
    try {
      const res = await fetch("http://localhost:8000/queryData");
      const data = await res.json();
      setQueries(data);
    } catch (error) {
      alert("There was an error loading queries data...");
    }
  };

  useEffect(() => {
    fetchQueries();
  }, []);

  return (
    <QueryContext.Provider value={{ fetchQueries, queries, setQueries }}>
      {children}
    </QueryContext.Provider>
  );
};

function useQuery() {
  const qcontext = useContext(QueryContext);
  if (qcontext === undefined)
    throw new Error("QueryContext was used outside QueryProvider");
  return qcontext;
}

export { QueryProvider, useQuery };
