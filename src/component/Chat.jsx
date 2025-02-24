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

  .message.admin {
    align-self: flex-start;
    background: #ba5d0b;
    color: #f8fcfe;
    padding: 10px;
    border-radius: 15px;
    max-width: 80%;
  }

  .message.user {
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
