import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Message from '../Message/Message'
import { useChat } from '../../context/ChatContext'
import './ChatWindow.css'

function ChatWindow() {
    const { id } = useParams()
    const navigate = useNavigate()
    const chatId = parseInt(id, 10)
    const { chats, handleSendMessage } = useChat()
    const chat = chats.find(c => c.id === chatId)
    const [inputText, setInputText] = useState('')
    const messagesEndRef = useRef(null)

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [chat?.messages])

    function handleSend() {
        if (inputText.trim() === '') return
        handleSendMessage(chatId, inputText)
        setInputText('')
    }

    function handleKeyDown(e) {
        if (e.key === 'Enter') handleSend()
    }

    if (!chat) {
        return (
            <div className="chat-window empty">
                <p>Chat no encontrado</p>
            </div>
        )
    }

    return (
        <div className="chat-window">
            <div className="chat-header">
                <button className="back-btn" onClick={() => navigate('/')}>←</button>
                <div className="avatar">{chat.name.charAt(0)}</div>
                <div>
                    <h3>{chat.name}</h3>
                    <span className={`chat-status ${chat.status}`}>
                        {chat.status}
                    </span>
                </div>
            </div>

            <div className="messages-container">
                {chat.messages.map(msg => (
                    <Message key={msg.id} message={msg} />
                ))}
                <div ref={messagesEndRef} />
            </div>

            <div className="input-area">
                <input
                    type="text"
                    placeholder="Escribí un mensaje..."
                    value={inputText}
                    onChange={e => setInputText(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <button onClick={handleSend}>Enviar</button>
            </div>
        </div>
    )
}

export default ChatWindow