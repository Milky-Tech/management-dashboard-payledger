import { Ticket, CloseCircle } from "iconsax-react";
import React from "react";

export function TicketDetails({
  open,
  setOpen,
  txnDetails,
  setShowChat,
  setShowMail,
  setAssign,
}) {
  const styles = {
    container: {
      padding: "0px",
      display: "flex",
      height: "180px",
    },
    column2: {
      position: "relative",
      width: "1px",
      display: "flex",
      justifyContent: "center",
      backgroundColor: "#D9D9D9",
      margin: "2px 8px 2px 3px",
    },
    node1: {
      width: "12px",
      height: "12px",
      margin: "0px",
      borderRadius: "50%",
      border: "1.5px solid black",
      background: "white",
    },

    nodeno: {
      width: "1px",
      height: "1px",
      margin: "0px auto",
      borderRadius: "50%",
      backgroundColor: "#D9D9D9",
    },
  };

  return (
    <>
      {open && (
        <div
          style={{
            position: "fixed",
            inset: "0",
            backgroundColor: "rgba(0, 0, 0, 0.4)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: "50",
          }}
        >
          <div
            className="scrollbar-hidden scrollbar-hide"
            style={{
              backgroundColor: "white",
              width: "500px",
              padding: "1rem 0em",
              boxShadow:
                "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
              position: "relative",
              maxHeight: "95vh",
              overflow: "scroll",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "0.2rem",
                padding: "0em 1.5rem 1em",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontWeight: "600",
                  fontSize: "1rem",
                }}
              >
                <Ticket size="20" color="#FFA500" variant="Bold" />
                #12345
              </div>
              <CloseCircle
                size="24"
                style={{ cursor: "pointer" }}
                onClick={() => setOpen(false)}
              />
            </div>

            {/* Transaction Summary */}
            <div style={{ display: "flex" }}>
              {/* Customer Info */}
              <div style={{ width: "45%" }}>
                <div
                  style={{
                    marginBottom: "1.2rem",
                    padding: "0em 1em 1em 1.5em",
                    borderBottom: "1.5px solid #D9D9D9",
                    borderTop: "1.5px solid #D9D9D9",
                  }}
                >
                  <h3
                    style={{
                      fontWeight: "500",
                      fontSize: "1.05rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    User Details
                  </h3>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(1, minmax(0, 1fr))",
                      gap: 20,
                      fontSize: "0.75rem",
                    }}
                  >
                    <span
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 5,
                      }}
                    >
                      <span style={{ color: "#6b7280" }}>User</span>{" "}
                      <span
                        style={{
                          display: "flex",
                          gap: 5,
                          alignItems: "center",
                        }}
                      >
                        <img
                          src="https://mypayledger.io/static/media/live-chat-avatar.65d12a788c4254c6b34e.png"
                          alt="uimg"
                          width={20}
                          height={20}
                        />{" "}
                        <span>{"UserName"}</span>
                      </span>
                    </span>
                    <span
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 5,
                      }}
                    >
                      <span style={{ color: "#6b7280" }}>Email</span>
                      <span>{" name@email.com"}</span>
                    </span>
                    <span
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 5,
                      }}
                    >
                      <span style={{ color: "#6b7280" }}>Transaction ID</span>{" "}
                      <span>name@gmail.com</span>
                    </span>
                    <span
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 5,
                      }}
                    >
                      <span style={{ color: "#6b7280" }}>
                        Submission Source
                      </span>
                      <span
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        {" "}
                        <span>{txnDetails.source}</span>
                        {txnDetails.source === "Chatbot" ? (
                          <button
                            style={{
                              background: "white",
                              border: "0px",
                              fontSize: "0.5rem",
                            }}
                            onClick={() => {
                              setShowChat(true);
                              setOpen(false);
                            }}
                          >
                            Open Chat
                          </button>
                        ) : (
                          <button
                            style={{
                              background: "white",
                              border: "0px",
                              fontSize: "0.5rem",
                            }}
                            onClick={() => {
                              setShowMail(true);
                              setOpen(false);
                            }}
                          >
                            Reply Mail
                          </button>
                        )}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Timeline */}
                <div style={{ marginBottom: "0.7rem", padding: "0em 1.5rem" }}>
                  <h3
                    style={{
                      fontWeight: "500",
                      fontSize: "1.05rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Ticket History
                  </h3>

                  <div style={styles.container}>
                    <div style={styles.column2}>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          height: "100%",
                          position: "absolute",
                          zIndex: 999,
                        }}
                      >
                        <span style={styles.node1}></span>

                        <span
                          style={{
                            width: "12px",
                            height: "12px",
                            margin: "0px auto",
                            borderRadius: "50%",
                            border: "1px solid black",
                            background: "white",
                          }}
                        ></span>
                        <span style={styles.nodeno}></span>
                      </div>
                    </div>

                    <div
                      style={{
                        fontSize: "0.7rem",
                        display: "flex",
                        flexDirection: "column",
                        paddingLeft: "5px",
                        gap: 26,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.7rem",
                          color: "#4b5563",
                        }}
                      >
                        <span
                          style={{
                            gap: 5,
                            display: "flex",
                            flexDirection: "column",
                          }}
                        >
                          <span style={{ color: "black", fontWeight: "550" }}>
                            Reassigned To Engineer <br />
                          </span>
                          <span style={{ fontSize: "0.7rem" }}>
                            4/14/2025 - 11:30 AM
                          </span>
                        </span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.7rem",
                          color: "#4b5563",
                        }}
                      >
                        <span
                          style={{
                            gap: 5,
                            display: "flex",
                            flexDirection: "column",
                          }}
                        >
                          <span style={{ color: "black", fontWeight: "550" }}>
                            Created by Username Via {txnDetails.source}
                          </span>
                          <span style={{ fontSize: "0.7rem" }}>
                            4/14/2025 - 11:30 AM
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tickets Details */}
              <div
                style={{
                  marginBottom: "1.2rem",
                  padding: "0em 1.5rem",
                  borderLeft: "1.5px solid #D9D9D9",
                  borderTop: "1.5px solid #D9D9D9",
                  maxWidth: "55%",
                }}
              >
                <h3
                  style={{
                    fontWeight: "500",
                    fontSize: "1.05rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  Tickets Details
                </h3>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    fontSize: "0.75rem",
                    gap: 12,
                  }}
                >
                  <span style={{ display: "flex", gap: 70 }}>
                    <span
                      style={{
                        display: "flex",
                        gap: 5,
                        flexDirection: "column",
                      }}
                    >
                      <span style={{ color: "#6b7280" }}>Ticket ID</span>
                      <span>{txnDetails.id}</span>
                    </span>
                    <span
                      style={{
                        display: "flex",
                        gap: 5,
                        flexDirection: "column",
                      }}
                    >
                      <span style={{ color: "#6b7280" }}>Issue type</span>
                      <span>{txnDetails.issueType}</span>
                    </span>
                  </span>
                  <span
                    style={{
                      display: "flex",
                      gap: 5,
                      flexDirection: "column",
                    }}
                  >
                    <span style={{ color: "#6b7280" }}>Description</span>
                    <div
                      style={{
                        border: "1px solid #6b7280",
                        borderRadius: "0.5em",
                        padding: "1em 0.7em",
                        maxWidth: "85%",
                        margin: "0px",
                        whiteSpace: "normal",
                        overflowWrap: "break-word",
                        wordWrap: "break-word",
                      }}
                    >
                      {txnDetails.description}
                    </div>
                  </span>
                  <span
                    style={{
                      display: "flex",
                      gap: 5,
                      flexDirection: "column",
                    }}
                  >
                    <span style={{ color: "#6b7280" }}>Status</span>{" "}
                    <div style={{ display: "flex", gap: 20 }}>
                      <div
                        style={{
                          borderRadius: "0.3em",
                          border: "1px solid #00B700",
                          background:
                            txnDetails.status === "Resolved"
                              ? "#D0F3C3"
                              : "#FFFFFF",
                          padding: "1em",
                          width: "28%",
                        }}
                      >
                        <span
                          style={{
                            display: "flex",
                            gap: 6,
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {" "}
                          <span
                            style={{
                              width: "6px",
                              height: "6px",
                              margin: "0px",
                              borderRadius: "50%",
                              backgroundColor: "#00B700",
                            }}
                          ></span>{" "}
                          {"Resolved"}
                        </span>
                      </div>
                      <span
                        style={{
                          borderRadius: "0.3em",
                          border: "1px solid #B2ABAB",
                          background:
                            txnDetails.status === "In review"
                              ? "#D0F3C3"
                              : "#FFFFFF",
                          padding: "1em 0.7em",
                          width: "30%",
                        }}
                      >
                        <span
                          style={{
                            display: "flex",
                            gap: 6,
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {" "}
                          <span
                            style={{
                              width: "6px",
                              height: "6px",
                              margin: "0px",
                              borderRadius: "50%",
                              backgroundColor: "orange",
                            }}
                          ></span>
                          {"In Progress"}
                        </span>
                      </span>
                    </div>
                  </span>
                  <span
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 5,
                    }}
                  >
                    <span style={{ color: "#6b7280" }}>Priority</span>
                    <span
                      style={{
                        display: "flex",
                        gap: 3,
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          borderRadius: "0.3em",
                          border: "1px solid #B2ABAB",
                          background:
                            txnDetails.priority === "High"
                              ? "#FFB6BA"
                              : "#FFFFFF",
                          padding: "1em",
                          width: "28%",
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        High
                      </span>
                      <span
                        style={{
                          borderRadius: "0.3em",
                          border: "1px solid #B2ABAB",
                          background:
                            txnDetails.priority === "Medium"
                              ? "#f3e5c3"
                              : "#FFFFFF",
                          padding: "1em",
                          width: "28%",
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        Medium
                      </span>
                      <span
                        style={{
                          borderRadius: "0.3em",
                          border: "1px solid #B2ABAB",
                          background:
                            txnDetails.priority === "Normal"
                              ? "#D0F3C3"
                              : "#FFFFFF",
                          padding: "1em",
                          width: "28%",
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        Normal
                      </span>
                    </span>
                  </span>
                  <span
                    style={{
                      display: "flex",
                      gap: 10,
                      flexDirection: "column",
                    }}
                  >
                    <span style={{ color: "#6b7280" }}>Add Note</span>
                    <textarea
                      style={{ borderRadius: "10px", marginBottom: "1rem" }}
                    />
                    {/* {Actions } */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "0.75rem",
                        padding: "0em 1rem",
                      }}
                    >
                      <button
                        style={{
                          padding: "0.5rem 1.6rem",
                          border: "1px solid #11328A",
                          borderRadius: "20px",
                          color: "#374151",
                          backgroundColor: "transparent",
                          cursor: "pointer",
                          fontSize: "0.8rem",
                        }}
                        onClick={() => {
                          setAssign(true);
                          setOpen(false);
                        }}
                      >
                        Reassign
                      </button>
                      <button
                        style={{
                          padding: "0.5rem 0.6rem",
                          backgroundImage:
                            "linear-gradient(to right, #0E2973, #1A4DD9)",
                          color: "white",
                          border: "none",
                          borderRadius: "20px",
                          cursor: "pointer",
                          fontSize: "0.8rem",
                        }}
                      >
                        Mark as Resolved
                      </button>
                    </div>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
