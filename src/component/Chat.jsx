// import React, { useState } from "react";

// const Chat = ({ onClose, lastMessage }) => {
//   const [messages, setMessages] = useState([
//     { text: lastMessage, sender: "bot" },
//   ]);
//   const [input, setInput] = useState("");

//   const handleSend = () => {
//     if (input.trim() === "") return;

//     // Add user message
//     setMessages([...messages, { text: input, sender: "user" }]);
//     setInput("");

//     // Simulate a bot response
//     setTimeout(() => {
//       setMessages((prevMessages) => [
//         ...prevMessages,
//         {
//           text: "User messaged back",
//           sender: "user",
//         },
//       ]);
//     }, 1000);
//   };

//   return (
//     <div style={styles.popup}>
//       <div style={styles.header}>
//         <h3>Chat Support</h3>
//         <button onClick={onClose} style={styles.closeButton}>
//           ✕
//         </button>
//       </div>
//       <div style={styles.chatContainer}>
//         {messages.map((msg, index) => (
//           <div
//             key={index}
//             style={
//               msg.sender === "user" ? styles.userMessage : styles.csMessage
//             }
//           >
//             {msg.text}
//           </div>
//         ))}
//       </div>
//       <div style={styles.inputContainer}>
//         <input
//           type="text"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="Type a message..."
//           style={styles.input}
//           onKeyPress={(e) => e.key === "Enter" && handleSend()}
//         />
//         <button onClick={handleSend} style={styles.sendButton}>
//           Send
//         </button>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   popup: {
//     position: "fixed",
//     top: "50%",
//     left: "50%",
//     transform: "translate(-50%, -50%)",
//     width: "400px",
//     height: "500px",
//     backgroundColor: "#fff",
//     boxShadow: "0px 0px 15px rgba(0,0,0,0.2)",
//     borderRadius: "10px",
//     display: "flex",
//     flexDirection: "column",
//     zIndex: 1000,
//   },
//   header: {
//     padding: "16px",
//     backgroundColor: "#2B3FB8",
//     color: "#fff",
//     borderTopLeftRadius: "10px",
//     borderTopRightRadius: "10px",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   closeButton: {
//     backgroundColor: "transparent",
//     color: "#fff",
//     border: "none",
//     fontSize: "20px",
//     cursor: "pointer",
//   },
//   chatContainer: {
//     flex: 1,
//     padding: "16px",
//     overflowY: "auto",
//     backgroundColor: "#f7f7f7",
//   },
//   csMessage: {
//     alignSelf: "flex-start",
//     backgroundColor: "#FC8908",
//     color: "#fff",
//     padding: "8px 12px",
//     borderRadius: "10px",
//     marginBottom: "8px",
//     maxWidth: "70%",
//     width: "80%",
//     fontSize: "15px",
//     fontWeight: "400",
//   },
//   userMessage: {
//     alignSelf: "flex-end",
//     backgroundColor: "#2B3FB8",
//     color: "#fff",
//     padding: "8px 12px",
//     borderRadius: "10px",
//     marginBottom: "8px",
//     maxWidth: "70%",
//     textAlign: "left",
//     marginRight: "auto",
//     width: "80%",
//     fontSize: "15px",
//     fontWeight: "400",
//   },
//   inputContainer: {
//     display: "flex",
//     padding: "16px",
//     borderTop: "1px solid #ddd",
//     backgroundColor: "#fff",
//     borderBottomLeftRadius: "10px",
//     borderBottomRightRadius: "10px",
//   },
//   input: {
//     flex: 1,
//     padding: "10px",
//     borderRadius: "20px",
//     border: "1px solid #ccc",
//     outline: "none",
//     marginRight: "8px",
//   },
//   sendButton: {
//     padding: "10px 20px",
//     backgroundColor: "#FC8908",
//     color: "#fff",
//     border: "none",
//     borderRadius: "20px",
//     cursor: "pointer",
//     outline: "none",
//   },
// };

// export default Chat;

import React, { useState, useRef } from "react";
import styled from "styled-components";

const ChatContainer = styled.div`
  position: fixed;
  bottom: 0;
  right: 20px;
  max-width: 350px;
  width: 100%;
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.2);
  border-radius: 10px 10px 0 0;
  font-family: Arial, sans-serif;

  .chat-header {
    background-color: #100768;
    color: white;
    padding: 10px 15px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .chat-body {
    max-height: 400px;
    overflow-y: auto;
    background: #f9f9f9;
    padding: 15px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .chat-footer {
    padding: 10px;
    border-top: 1px solid #ddd;
    background: white;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .input {
    flex-grow: 1;
    border: 1px solid #ddd;
    border-radius: 20px;
    padding: 8px 12px;
    outline: none;
  }

  .send-button {
    background: #100768;
    color: white;
    padding: 8px 12px;
    border: none;
    border-radius: 20px;
    cursor: pointer;
  }

  .send-button:hover {
    background: #005983;
  }

  .message.user {
    align-self: flex-start;
    background: #f68627;
    color: #f8fcfe;
    padding: 10px;
    border-radius: 15px;
    max-width: 80%;
  }

  .message.admin {
    align-self: flex-end;
    background: #100768;
    color: white;
    padding: 10px;
    border-radius: 15px;
    max-width: 80%;
  }
`;

const Chat = ({ toggleChat, messages, setMessages }) => {
  const [chatOpen, setChatOpen] = useState(true);
  const chatBodyRef = useRef(null);

  const [newMessage, setNewMessage] = useState();
  console.log(messages);

  const handleSendMessage = () => {
    if (newMessage.trim() === "") return;

    //     // Add admin message
    setMessages([
      ...messages,
      { sender: "admin", text: newMessage, timeStamp: "2023" },
    ]);
    setNewMessage("");
  };
  return (
    <ChatContainer>
      <div className="chat-header" onClick={() => setChatOpen(!chatOpen)}>
        Chat with User
        <span>{chatOpen ? "▼" : "▲"}</span>{" "}
        <span onClick={toggleChat} style={{ color: "red" }}>
          X
        </span>
      </div>
      {chatOpen && (
        <>
          <div className="chat-body" ref={chatBodyRef}>
            {messages.map((msg) =>
              msg.sender === "user" ? (
                <p
                  style={{
                    background: "blue",
                    color: "white",
                    paddingLeft: "6px",
                    padding: "4px",
                    borderRadius: "10px",
                    width: "80%",
                    marginBottom: "0px",
                  }}
                >
                  {msg.text}
                </p>
              ) : (
                <p
                  style={{
                    background: "orange",
                    color: "white",
                    paddingLeft: "6px",
                    padding: "6px",
                    borderRadius: "10px",
                    width: "80%",
                    marginRight: "0px",
                    margin: "auto",
                    marginBottom: "0px",
                  }}
                >
                  {msg.text}
                </p>
              )
            )}
          </div>
          <div className="chat-footer">
            <input
              type="text"
              className="input"
              placeholder="Type a reply..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            />
            <button className="send-button" onClick={() => handleSendMessage()}>
              Send
            </button>
          </div>
        </>
      )}
    </ChatContainer>
  );
};

export default Chat;
