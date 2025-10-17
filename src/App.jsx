import React, { useState } from 'react'
import ChatWidget from './components/ChatWidget'
import Home from './components/Home'

export default function App() {
  const [showChat, setShowChat] = useState(false)

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="logo">
          🏥 LOGOIPSUM
        </div>
        <nav className="nav-menu">
          <button className="nav-btn book-appointment">Book Appointment</button>
          <button className="nav-btn">Doctors</button>
          <button className="nav-btn">Departments</button>
          <button className="nav-btn">Contact</button>
          <div className="profile-avatar">A</div>
        </nav>
      </header>
      <main className="main-area">
        <div className="content">
          <Home />
        </div>
        {showChat && (
          <aside className="chat-area">
            <ChatWidget onClose={() => setShowChat(false)} />
          </aside>
        )}
      </main>
      {!showChat && (
        <button className="chat-bubble" onClick={() => setShowChat(true)}>
          <span className="chat-text">Hey John! 👋</span>
          <div className="avatar-small">
            <img src="/assets/avatar.png" alt="Sonia" />
          </div>
        </button>
      )}
    </div>
  )
}
