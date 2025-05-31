import React, { useRef, useState } from "react";
import {
  Image,
  MinusCirlce,
  TextBold,
  TextItalic,
  TextUnderline,
  Paperclip2,
  Link1,
} from "iconsax-react";

const MailChat = ({ showMail, setShowMail, onClose, recipientEmail }) => {
  const messageRef = useRef(null);
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const [attachments, setAttachments] = useState([]);
  const [images, setImages] = useState([]);
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + images.length > 10) {
      alert("Maximum of 10 images allowed!");
      return;
    }
    setImages([...images, ...files]);
  };

  if (!showMail) return null;

  const styles = {
    container: {
      position: "fixed",
      bottom: "20px",
      right: "20px",
      width: "320px",
      zIndex: 9999,
      backgroundColor: "#f9fafb",
      borderRadius: "10px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      overflow: "hidden",
      fontFamily: "sans-serif",
    },
    header: {
      backgroundColor: "#667085",
      color: "#fff",
      padding: "10px 12px",
      fontSize: "14px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    input: {
      width: "100%",
      padding: "10px 12px",
      fontSize: "13px",
      border: "none",
      borderBottom: "1px solid #e5e7eb",
      backgroundColor: "transparent",
      outline: "none",
    },
    editable: {
      width: "100%",
      minHeight: "80px",
      padding: "10px 12px",
      fontSize: "13px",
      border: "none",
      borderBottom: "1px solid #e5e7eb",
      backgroundColor: "transparent",
      outline: "none",
      resize: "none",
      overflowY: "auto",
    },
    footer: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 12px",
    },
    sendButton: {
      background: "linear-gradient(to left, #1A4DD9, #0E2973)",
      color: "white",
      padding: "8px 16px",
      borderRadius: "20px",
      border: "none",
      fontSize: "13px",
      cursor: "pointer",
    },
    toolbar: {
      display: "flex",
      gap: "8px",
      color: "#4b5563",
    },
    iconButton: {
      background: "none",
      border: "none",
      cursor: "pointer",
      padding: "4px",
    },
    attachmentList: {
      padding: "4px 12px",
      fontSize: "12px",
      color: "#374151",
    },
    fileItem: {
      marginTop: "4px",
      backgroundColor: "#e5e7eb",
      padding: "4px 8px",
      borderRadius: "6px",
    },
  };

  const formatText = (command) => {
    document.execCommand(command, false, null);
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setAttachments(files);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = e.target.subject.value;
    const message = messageRef.current.innerHTML;

    const formData = new FormData();
    formData.append("email", recipientEmail);
    formData.append("subject", subject);
    formData.append("message", message);

    attachments.forEach((file, idx) =>
      formData.append(`attachment_${idx}`, file)
    );

    // TODO: send formData
    console.log("Sending:", Object.fromEntries(formData.entries()));

    onClose();
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span>Reply</span>
        <button
          onClick={() => setShowMail(false)}
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >
          <MinusCirlce size={20} color="#e5e7eb" />
        </button>
      </div>

      <form onSubmit={handleSubmit} style={{ padding: "0px 10px 10px 10px" }}>
        <input
          type="email"
          value={recipientEmail}
          disabled
          style={{ ...styles.input, color: "#4b5563" }}
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          style={styles.input}
          required
        />

        <div
          contentEditable
          ref={messageRef}
          style={styles.editable}
          placeholder="Body Text"
        />

        {attachments.length > 0 && (
          <div style={styles.attachmentList}>
            {attachments.map((file, index) => (
              <div key={index} style={styles.fileItem}>
                📎 {file.name}
              </div>
            ))}
          </div>
        )}
        {images.length > 0 && (
          <div style={styles.attachmentList}>
            {images.map((img, index) => (
              <div key={index} style={styles.fileItem}>
                <Image size={10} /> {img.name}
              </div>
            ))}
          </div>
        )}

        <div style={styles.footer}>
          <button type="submit" style={styles.sendButton}>
            Send
          </button>
          <div style={styles.toolbar}>
            <button
              type="button"
              style={styles.iconButton}
              onClick={() => fileInputRef.current.click()}
            >
              <Paperclip2 size={18} />
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                multiple
                onChange={handleFileChange}
              />
            </button>
            <button type="button" style={styles.iconButton}>
              <Link1 size={18} />
            </button>
            <button
              type="button"
              style={styles.iconButton}
              onClick={() => imageInputRef.current.click()}
            >
              <Image size={18} />
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                ref={imageInputRef}
                style={{ display: "none" }}
              />
            </button>
            <button
              type="button"
              style={styles.iconButton}
              onClick={() => formatText("bold")}
            >
              <TextBold size={18} />
            </button>
            <button
              type="button"
              style={styles.iconButton}
              onClick={() => formatText("italic")}
            >
              <TextItalic size={18} />
            </button>
            <button
              type="button"
              style={styles.iconButton}
              onClick={() => formatText("underline")}
            >
              <TextUnderline size={18} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default MailChat;
