import { createContext, useContext, useState } from 'react'

const ChatContext = createContext()

const autoResponses = [
    '¡Hola! ¿Cómo estás?',
    'Qué bueno saber de vos!',
    'Entiendo, seguí contándome.',
    'Interesante lo que decís.',
    'Si, estoy de acuerdo',
    'Jaja, qué gracioso!',
    'Jefe todo bien?',
    'Llego en breve',
]

function getTime() {
    const now = new Date()
    return now.toLocaleTimeString('es-AR', {
        hour: '2-digit',
        minute: '2-digit'
    })
}

export function ChatProvider({ children }) {
    const [chats, setChats] = useState([
        { id: 1, name: 'Maria Lopez', status: 'online', messages: [] },
        { id: 2, name: 'Carlos Ruiz', status: 'offline', messages: [] }
    ])

    const [activeChatId, setActiveChatId] = useState(1)
    const [showChat, setShowChat] = useState(window.innerWidth > 768)

    function handleSendMessage(text) {
        const userMessage = {
            id: Date.now(),
            text: text,
            sender: 'user',
            time: getTime()
        }

        setChats(prevChats =>
            prevChats.map(chat =>
                chat.id === activeChatId
                    ? { ...chat, messages: [...chat.messages, userMessage] }
                    : chat
            )
        )

        setTimeout(() => {
            const randomResponse = autoResponses[
                Math.floor(Math.random() * autoResponses.length)
            ]

            const botMessage = {
                id: Date.now() + 1,
                text: randomResponse,
                sender: 'bot',
                time: getTime()
            }

            setChats(prevChats =>
                prevChats.map(chat =>
                    chat.id === activeChatId
                        ? { ...chat, messages: [...chat.messages, botMessage] }
                        : chat
                )
            )
        }, 1000)
    }

    function handleAddChat() {
        const name = prompt('Nombre del nuevo chat:')
        if (!name || name.trim() === '') return

        const newChat = {
            id: Date.now(),
            name: name.trim(),
            status: 'online',
            messages: []
        }

        setChats(prevChats => [...prevChats, newChat])
        setActiveChatId(newChat.id)
        setShowChat(true)
    }

    function handleSelectChat(id) {
        setActiveChatId(id)
        setShowChat(true)
    }

    return (
        <ChatContext.Provider value={{
            chats,
            activeChatId,
            showChat,
            setShowChat,
            handleSendMessage,
            handleAddChat,
            handleSelectChat
        }}>
            {children}
        </ChatContext.Provider>
    )
}

export function useChat() {
    return useContext(ChatContext)
}