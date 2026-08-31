import React from 'react'
import { useSelector} from 'react-redux'
import ReactMarkdown from 'react-markdown'
import { useChat } from '../hooks/useChat'
import { useState, useEffect, useRef } from "react";
import Loader from "../../components/pages/Loader"
import remarkGfm from "remark-gfm"
import { useAuth } from '../../auth/hook/useAuth';

import { Menu, X } from "lucide-react";

import "../styles/dashboard.scss"


const Dashboard = () => {
  const { handlelogout } = useAuth();
  const chat = useChat();
  const [inputmsg, setinputmsg] = useState("");
  const user = useSelector((state) => state.auth.user);
  // console.log(user);

  const chats = useSelector((state) => state.chat.chats);
  const currentChatid = useSelector((state) => state.chat.currentChatid);
  const loading = useSelector((state) => state.chat.isLoading);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const messagesEndRef = useRef(null); // 👈 marks the bottom of the message list

  const logoutuser = async () => {
    await handlelogout();
  }

  const submitData = async (e) => {
    e.preventDefault();
    if (!inputmsg.trim()) return;
    await chat.handleSendMessage({ message: inputmsg, chatId: currentChatid }); // adjust to your actual send fn
    setinputmsg("");
  };

  const openChat = async (chatId) => {
    await chat.handlegetMessages(chatId, chats);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chats[currentChatid]?.messages, currentChatid]);

  useEffect(() => {
    chat.initializeSocket();
    chat.handlegetChats();
  }, []);

  const reload = () => {
    window.location.reload();
  };

  if (loading) {
    return <Loader fullScreen color="#2DD4BF" />;
  }
  // console.log(chats)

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
            <h2>user: {user.username}</h2>
          <div className="newchat">
            <button onClick={reload} className="create">
              Create NewChat
            </button>
          </div>
          <h2>Chats</h2>
          <div className="chats">
            {Object.values(chats).map((chat, index) => {
              return (
                <button
                  onClick={() => {
                    openChat(chat.id);
                    setSidebarOpen(false);
                  }}
                  key={index}
                >
                  {chat.title}
                </button>
              );
            })}
          </div>
          <button onClick={logoutuser} className='logout'>logout</button>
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
          {chats[currentChatid]?.messages.map((msg) => {
            return (
              <div key={msg.id} className={msg.role === "user" ? "user" : "ai"}>
                {msg.role === "ai" ? (
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content || msg.message}</ReactMarkdown>
                ) : (
                  <p>{msg.content || msg.message}</p>
                )}
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </main>

        <form className="chat-input" onSubmit={submitData}>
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