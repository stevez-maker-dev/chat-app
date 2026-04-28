import { ChatProvider } from './context/ChatContext'
import Sidebar from './components/Sidebar/Sidebar'
import ChatWindow from './components/ChatWindow/ChatWindow'
import './App.css'

function App() {
  return (
    <ChatProvider>
      <div className="app-container">
        <Sidebar />
        <ChatWindow />
      </div>
    </ChatProvider>
  )
}

export default App