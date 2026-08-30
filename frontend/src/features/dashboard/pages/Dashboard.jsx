import React from 'react'
import { useSelector } from 'react-redux'
import { useChat } from '../hooks/useChat'
import { useState, useEffect } from "react";

import { Menu, X, Home, Compass, Library, Settings } from "lucide-react";

import "../styles/dashboard.scss"




const Dashboard = () => {
  const chat = useChat();
  const [inputmsg, setinputmsg] = useState("");
    const user = useSelector((state)=>state.auth.user)
  // console.log(user);

  const chats = useSelector((state) => state.chat.chats)
  const currentChatid = useSelector((state)=>state.chat.currentChatid)

  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const submitData = async (e) => {
            e.preventDefault();
            if (!inputmsg.trim()) return;
    await chat.handleSendMessage({ message: inputmsg, chatId: currentChatid }); // adjust to your actual send fn
            setinputmsg("");
  }
  
  useEffect(() => {
    chat.initializeSocket()
  }, [])

  return (
    <div className="layout">
      {/* Mobile overlay, closes the drawer on tap */}
      {sidebarOpen && (
        <div
          className="layout__overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "sidebar--open" : ""}`}>
        <div className="sidebar__header">
          <span className="sidebar__logo">Seekr</span>
          <button
            className="icon-btn sidebar__close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar__nav">
          <p>Chats</p>
          <div className="chats"></div>
        </nav>
      </aside>

      {/* Main content */}
      <div className="content">
        <div className="topbar">
          <button
            className="icon-btn"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>
          <span className="topbar__title">Seekr</span>
        </div>

        <main className="content__scroll">
          {
            chats[currentChatid]?.messages.map((msg) => {
              return (
                <div  key={msg.id} className={msg.role == "user"?"user":"ai"}>
                  <p>{msg.content}</p>
                </div>
              )
            })
          }
        </main>

        <form
          className="chat-input"
          onSubmit={submitData}
        >
          <input
            type="text"
            className="chat-input__field"
            placeholder="Type a message..."
            value={inputmsg}
            onChange={(e) => setinputmsg(e.target.value)}
          />
          <button type="submit" className="chat-input__send">
            Send
          </button>
        </form>
      </div>
    </div>
);
}

export default Dashboard