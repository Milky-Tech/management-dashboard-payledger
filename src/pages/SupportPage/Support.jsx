import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import ChatHelp from "../../component/Chat";
import MailChat from "../../component/MailChat";
import TicketForm from "../../component/TicketForm";
import ReAssign from "../../component/ReAssign";

const Support = () => {
  const [showChat, setShowChat] = useState(false);
  const [showMail, setShowMail] = useState(false);
  const [assign, setAssign] = useState(false);
  const [showTicketForm, setTicketForm] = useState(false);
  return (
    <div
      style={{
        padding: "0px",
        backgroundColor: "#f7f7f7",
      }}
    >
      <Outlet
        context={{
          showChat,
          setShowChat,
          showMail,
          setShowMail,
          setAssign,
          setTicketForm,
        }}
      />
      {showTicketForm && <TicketForm onClose={() => setTicketForm(false)} />}

      <ChatHelp fullWidth={showChat} toggleFullWidth={setShowChat} />
      <MailChat
        showMail={showMail}
        setShowMail={setShowMail}
        onClose={() => setShowMail(false)}
        // onSend={handleSendReply}
        recipientEmail="user@example.com"
      />
      <ReAssign setAssign={setAssign} assign={assign} />
    </div>
  );
};

export default Support;
