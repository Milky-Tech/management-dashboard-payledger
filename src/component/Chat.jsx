import { MinusCirlce, Send } from "iconsax-react";
import { useState } from "react";
import styled from "styled-components";

const ChatHelpWrapper = styled.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 9999;

  .chat-popup {
    width: ${(props) => (props.fullWidth ? "320px" : "0")};
    height: ${(props) => (props.fullWidth ? "410px" : "0px")};
    background-color: white;
    border-radius: 15px;
    transition: all 0.4s ease;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    position: relative;
  }

  .chat-responses {
    width: 100%;
    height: 230px;
    padding: 10px;
    overflow-y: auto;
  }

  .chat-message-user {
    background-color: #f68627;
    text-align: left;
    margin-right: auto;
    width: 80%;
    color: #fff;
    padding: 12px;
    border-radius: 20px;
    margin-bottom: 20px;
    font-size: 15px;
    font-weight: 400;
  }

  .chat-message-bot {
    background-color: #0d2a75;
    text-align: left;
    margin-left: auto;
    width: 80%;
    color: #fff;
    padding: 12px;
    border-radius: 20px;
    margin-bottom: 20px;
    font-size: 15px;
    font-weight: 400;
  }

  .chat-field-toggler {
    height: 90px;
    background-color: #f68627;
    border-top-left-radius: 15px;
    border-top-right-radius: 0px;
  }

  .chat-field-header {
    height: 90px;
    background-color: #0d2a75;
    border-top-left-radius: 15px;
    border-bottom-right-radius: 100px;
    border-top-right-radius: 0px;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .chat-close-btn {
    background-color: rgba(0, 0, 0, 0.1);
    height: 30px;
    width: 30px;
    border-radius: 50px;
    border: none;
    color: white;
    display: flex;
    align-items: center;
    cursor: pointer;
  }

  button.chat-close-btn i {
    margin-left: -1px;
  }

  .input-field-holder {
    display: grid;
    grid-template-columns: auto 35px;
    width: 85%;
    border-radius: 50px;
    align-items: center;
    background-color: #e8ebf0;
    padding: 2px 5px;
    margin-top: 5px;
    bottom: 10px;
  }

  .input-field-textarea,
  .input-field-textarea:focus:not([readonly]) {
    margin: 0;
    border-bottom: none;
    color: white;
    box-shadow: none;
    padding-left: 10px;
    background-color: transparent;
    resize: none;
    outline-width: 0px;
    color: #000;
    border: none;
  }

  .btn-send {
    margin: 5px 0;
    width: 35px;
    height: 35px;
    border-radius: 50%;
    background-color: #f7f7f8;
    color: #202123ab;
    border: none;
    display: flex;
    align-items: center;
    cursor: pointer;
  }

  .btn-send-icon {
    font-size: 1rem;
    margin-left: -2px;
  }

  @media only screen and (max-width: 600px) {
    right: 10px;
    bottom: 10px;
    .chat-popup {
      width: ${(props) => (props.fullWidth ? "95vw" : "0")};
      height: ${(props) => (props.fullWidth ? "400px" : "0")};
    }
  }
`;

const ChatHelp = ({ fullWidth, toggleFullWidth }) => {
  const [loading, toggleLoading] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [chatLog, setChatLog] = useState([
    {
      msg: "Hi I’m Lisa, here to assist you with your questions on site navigation, utilities, and more!",
      sender: "bot",
    },
    {
      msg: "Hi Lisa, thank you! Can you help me find the agents?",
      sender: "user",
    },
  ]);

  const editPrompt = (e) => setPrompt(e.target.value);

  const triggerPrompt = () => {
    if (!prompt.trim()) return;
    toggleLoading(true);
    setChatLog([...chatLog, { msg: prompt, sender: "user" }]);
    setPrompt("");
    setTimeout(() => toggleLoading(false), 1000); // mock delay
  };

  const stopPrompt = () => toggleLoading(false);
  if (!fullWidth) return null;
  return (
    <ChatHelpWrapper fullWidth={fullWidth}>
      <div className="chat-popup">
        <div className="chat-field-toggler">
          <div className="chat-field-header">
            {fullWidth && (
              <>
                <div
                  style={{
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  {" "}
                  <img
                    src="https://mypayledger.io/static/media/live-chat-avatar.65d12a788c4254c6b34e.png"
                    alt="User"
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                    }}
                  />
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 0 }}
                  >
                    <span style={{ fontSize: "1.5em" }}>Payledger AI</span>
                    <span
                      style={{
                        color: "#43EE7D",
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      <span
                        style={{
                          width: "6px",
                          height: "6px",
                          margin: "0px",
                          borderRadius: "50%",
                          backgroundColor: "#43EE7D",
                        }}
                      ></span>
                      <span>{"online"}</span>
                    </span>
                  </div>
                </div>
                <button
                  className="chat-close-btn"
                  onClick={() => toggleFullWidth(false)}
                >
                  <MinusCirlce size={22} color="white" />
                </button>
              </>
            )}
          </div>
        </div>

        {fullWidth && (
          <>
            <div className="chat-responses">
              {chatLog.map((msg, i) => (
                <div
                  key={i}
                  className={
                    msg.sender === "user"
                      ? "chat-message-user"
                      : "chat-message-bot"
                  }
                >
                  {msg.msg}
                </div>
              ))}
            </div>
            <div
              style={{
                background: "white",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: "65px",
                borderRadius: "0px 0px 20px 0px",
                boxShadow: "0 -4px 8px -2px rgba(0, 0, 0, 0.3)",
              }}
            >
              <div className="input-field-holder">
                <textarea
                  placeholder="Type your message here..."
                  value={prompt}
                  onChange={editPrompt}
                  className="materialize-textarea input-field-textarea"
                />
                <div className="btn-holder">
                  {loading ? (
                    <button onClick={stopPrompt} className="btn btn-send">
                      <i className="fa fa-stop btn-send-icon" />
                    </button>
                  ) : (
                    <button onClick={triggerPrompt} className="btn btn-send">
                      <Send color="#4361EE" size={22} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </ChatHelpWrapper>
  );
};

export default ChatHelp;
