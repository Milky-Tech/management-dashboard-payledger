import { useContext, useEffect, useState, createContext } from "react";

const TransactionContext = createContext();
const BASEURL = "http://localhost:8000";

const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]); // Fixed the typo here

  const fetchTransaction = async () => {
    try {
      const res = await fetch(`${BASEURL}/transactions`);
      const data = await res.json();
      setTransactions(data);
    } catch {
      alert("Error loading transactions data...");
    }
  };

  useEffect(() => {
    fetchTransaction();
  }, []);

  return (
    <TransactionContext.Provider
      value={{ transactions, fetchTransaction, setTransactions }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

const useTransactions = () => {
  const tcontext = useContext(TransactionContext);
  if (tcontext === undefined)
    throw new Error("TransactionContext was used outside TransactionProvider");
  return tcontext;
};

export { TransactionProvider, useTransactions };
