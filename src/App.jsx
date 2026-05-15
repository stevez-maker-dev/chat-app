import { BrowserRouter, Routes, Route, Outlet, useMatch } from 'react-router-dom'
import { ChatProvider } from './context/ChatContext'
import Sidebar from './components/Sidebar/Sidebar'
import ChatWindow from './components/ChatWindow/ChatWindow'
import './App.css'

function AppLayout() {
  const match = useMatch('/chat/:id')
  const isChatActive = !!match

  return (
    <div className={`app-container ${isChatActive ? 'chat-active' : ''}`}>
      <Sidebar />
      <Outlet />
    </div>
  )
}

function EmptyChat() {
  return (
    <div className="chat-window empty">
      <p>Seleccioná un chat para empezar</p>
    </div>
  )
}

function App() {
  return (
    <ChatProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<EmptyChat />} />
            <Route path="chat/:id" element={<ChatWindow />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ChatProvider>
  )
}

export default App