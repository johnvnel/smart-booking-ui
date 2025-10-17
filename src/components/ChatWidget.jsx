import React, {useState, useRef, useEffect} from 'react'
import mockConversation from '../mock/mockConversation'
import DoctorCard from './DoctorCard'
import TimeSlot from './TimeSlot'

export default function ChatWidget({ onClose }) {
  const [messages, setMessages] = useState(mockConversation)
  const [input, setInput] = useState('')
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const endRef = useRef(null)

  useEffect(() => endRef.current?.scrollIntoView({behavior: 'smooth'}), [messages])

  function renderMessage(m) {
    if (m.type === 'doctors') {
      return (
        <div key={m.id} className="bubble assistant">
          <div className="message-text">{m.text}</div>
          <div className="doctors-list">
            {m.doctors.map(doctor => (
              <DoctorCard 
                key={doctor.id} 
                doctor={doctor} 
                onSelect={setSelectedDoctor}
              />
            ))}
          </div>
          {selectedDoctor && (
            <div className="time-slots">
              {selectedDoctor.timeSlots.map(time => (
                <TimeSlot
                  key={time}
                  time={time}
                  isSelected={selectedTime === time}
                  onSelect={setSelectedTime}
                />
              ))}
            </div>
          )}
        </div>
      )
    }
    
    return (
      <div key={m.id} className={'bubble '+ (m.from==='user' ? 'user' : 'assistant')}>
        {m.text}
      </div>
    )
  }

  function send() {
    if (!input.trim()) return
    const newMsg = { id: Date.now(), from: 'user', text: input.trim() }
    setMessages(prev => [...prev, newMsg])
    setInput('')
    setTimeout(() => {
      const reply = {
        id: Date.now()+1,
        from: 'assistant',
        text: generateReply(input)
      }
      setMessages(prev => [...prev, reply])
    }, 600)
  }

  function onKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault(); send()
    }
  }

  return (
    <div className="chat-widget" role="complementary" aria-label="Chat with Sonia">
      <div className="chat-header">
        <img src="/assets/avatar.png" className="avatar" alt="Sonia" />
        <div className="title">Virtual Assistant Sonia</div>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
      <div className="chat-body">
        {messages.map(renderMessage)}
        <div ref={endRef} />
      </div>
      <div className="chat-input">
        <div className="input-icons">
          <span>🎧</span>
          <span>🌐</span>
          <span>🎤</span>
        </div>
        <textarea
          placeholder="This is where I type"
          value={input}
          onChange={e=>setInput(e.target.value)}
          onKeyDown={onKey}
          rows={2}
        />
        <button onClick={send} aria-label="send">➤</button>
      </div>
    </div>
  )
}

function generateReply(userText) {
  const t = userText.toLowerCase()
  if (t.includes('doctor') || t.includes('see a doctor')) return "I can book an appointment. Which day works for you?"
  if (t.includes('pain') || t.includes('hurt')) return "Sorry to hear that. Can you tell me which body part and how long since the pain started?"
  if (t.includes('thank')) return "You're welcome — happy to help."
  return "Got it. Can you give me a little more detail so I can help find the right doctor?"
}
