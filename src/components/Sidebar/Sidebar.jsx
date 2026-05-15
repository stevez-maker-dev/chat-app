import { useState } from 'react'
import { useNavigate, useMatch } from 'react-router-dom'
import ChatItem from '../ChatItem/ChatItem'
import { useChat } from '../../context/ChatContext'
import './Sidebar.css'

function Sidebar() {
    const { chats, handleAddChat } = useChat()
    const navigate = useNavigate()
    const match = useMatch('/chat/:id')
    const activeChatId = match ? parseInt(match.params.id, 10) : null
    
    const [searchText, setSearchText] = useState('')

    const onAddChat = () => {
        const newId = handleAddChat()
        if (newId) {
            navigate(`/chat/${newId}`)
        }
    }

    const filteredChats = chats.filter(chat =>
        chat.name.toLowerCase().includes(searchText.toLowerCase())
    )

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h2>Chats</h2>
                <button className="add-chat-btn" onClick={onAddChat}>+</button>
            </div>

            <div className="search-container">
                <input
                    type="text"
                    placeholder="Buscar chat..."
                    value={searchText}
                    onChange={e => setSearchText(e.target.value)}
                    className="search-input"
                />
            </div>

            <div className="chat-list">
                {filteredChats.map(chat => (
                    <ChatItem
                        key={chat.id}
                        chat={chat}
                        isActive={chat.id === activeChatId}
                        onSelect={() => navigate(`/chat/${chat.id}`)}
                    />
                ))}
            </div>
        </div>
    )
}

export default Sidebar