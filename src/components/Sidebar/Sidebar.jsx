import { useState } from 'react'
import ChatItem from '../ChatItem/ChatItem'
import { useChat } from '../../context/ChatContext'
import './Sidebar.css'

function Sidebar() {
    const { chats, activeChatId, handleSelectChat, handleAddChat } = useChat()
    const [searchText, setSearchText] = useState('')

    const filteredChats = chats.filter(chat =>
        chat.name.toLowerCase().includes(searchText.toLowerCase())
    )

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h2>Chats</h2>
                <button className="add-chat-btn" onClick={handleAddChat}>+</button>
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
                        onSelect={handleSelectChat}
                    />
                ))}
            </div>
        </div>
    )
}

export default Sidebar