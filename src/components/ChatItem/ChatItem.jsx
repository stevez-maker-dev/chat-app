import './ChatItem.css'

function ChatItem({ chat, isActive, onSelect }) {
    return (
        <div
            className={`chat-item ${isActive ? 'active' : ''}`}
            onClick={() => onSelect(chat.id)}
        >
            <div className='avatar'>
                {chat.name.charAt(0)}
            </div>

            <div className='chat-info'>
                <span className='chat-name'>{chat.name}</span>
                <span className={`chat-status ${chat.status}`}>
                    {chat.status}
                </span>
            </div>
        </div>
    )
}

export default ChatItem