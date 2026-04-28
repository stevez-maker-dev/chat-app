import './Message.css'

function Message({ message }) {
    return (
        <div className={`message ${message.sender}`}>
            <div className='message-bubble'>
                <p>{message.text}</p>
                <span className='message-time'>{message.time}</span>
            </div>
        </div>
    )
}

export default Message