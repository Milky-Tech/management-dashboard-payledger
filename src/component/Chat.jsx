import React, { useState } from "react";

const Chat = ({ onClose, lastMessage }) => {
  const [messages, setMessages] = useState([
    { text: lastMessage, sender: "bot" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim() === "") return;

    // Add user message
    setMessages([...messages, { text: input, sender: "user" }]);
    setInput("");

    // Simulate a bot response
    setTimeout(() => {
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          text: "User messaged back",
          sender: "user",
        },
      ]);
    }, 1000);
  };

  return (
    <div style={styles.popup}>
      <div style={styles.header}>
        <h3>Chat Support</h3>
        <button onClick={onClose} style={styles.closeButton}>
          ✕
        </button>
      </div>
      <div style={styles.chatContainer}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={
              msg.sender === "user" ? styles.userMessage : styles.csMessage
            }
          >
            {msg.text}
          </div>
        ))}
      </div>
      <div style={styles.inputContainer}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          style={styles.input}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend} style={styles.sendButton}>
          Send
        </button>
      </div>
    </div>
  );
};

const styles = {
  popup: {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "400px",
    height: "500px",
    backgroundColor: "#fff",
    boxShadow: "0px 0px 15px rgba(0,0,0,0.2)",
    borderRadius: "10px",
    display: "flex",
    flexDirection: "column",
    zIndex: 1000,
  },
  header: {
    padding: "16px",
    backgroundColor: "#2B3FB8",
    color: "#fff",
    borderTopLeftRadius: "10px",
    borderTopRightRadius: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  closeButton: {
    backgroundColor: "transparent",
    color: "#fff",
    border: "none",
    fontSize: "20px",
    cursor: "pointer",
  },
  chatContainer: {
    flex: 1,
    padding: "16px",
    overflowY: "auto",
    backgroundColor: "#f7f7f7",
  },
  csMessage: {
    alignSelf: "flex-start",
    backgroundColor: "#FC8908",
    color: "#fff",
    padding: "8px 12px",
    borderRadius: "10px",
    marginBottom: "8px",
    maxWidth: "70%",
    width: "80%",
    fontSize: "15px",
    fontWeight: "400",
  },
  userMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#2B3FB8",
    color: "#fff",
    padding: "8px 12px",
    borderRadius: "10px",
    marginBottom: "8px",
    maxWidth: "70%",
    textAlign: "left",
    marginRight: "auto",
    width: "80%",
    fontSize: "15px",
    fontWeight: "400",
  },
  inputContainer: {
    display: "flex",
    padding: "16px",
    borderTop: "1px solid #ddd",
    backgroundColor: "#fff",
    borderBottomLeftRadius: "10px",
    borderBottomRightRadius: "10px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "20px",
    border: "1px solid #ccc",
    outline: "none",
    marginRight: "8px",
  },
  sendButton: {
    padding: "10px 20px",
    backgroundColor: "#FC8908",
    color: "#fff",
    border: "none",
    borderRadius: "20px",
    cursor: "pointer",
    outline: "none",
  },
};

export default Chat;
