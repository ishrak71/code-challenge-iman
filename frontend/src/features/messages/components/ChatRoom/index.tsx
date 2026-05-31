/**
 * ChatRoom
 *
 * Floating glass panel that shows a real-time city chat room.
 * All users who have selected the same city share the same WebSocket room
 * and can see each other's messages instantly.
 *
 * @props city    Name of the selected city (WebSocket room key)
 * @props sender  Display name of the current user
 */

// packages
import type { FC, KeyboardEvent } from 'react'
import { useState, useRef, useEffect } from 'react'
import { SendOutlined } from '@ant-design/icons'

// same folder
import { useChatRoom } from '../../hooks/useChatRoom'
import {
  Panel,
  PanelHeader,
  PanelTitle,
  ToggleIcon,
  StatusDot,
  MessageList,
  MessageRow,
  SenderName,
  Bubble,
  Timestamp,
  EmptyChat,
  InputRow,
  ChatInput,
  SendBtn,
} from './styled'

type Props = {
  city: string
  sender: string
}

const ChatRoom: FC<Props> = ({ city, sender }) => {
  const [open, setOpen]   = useState(true)
  const [input, setInput] = useState('')
  const { messages, sendMessage, connected } = useChatRoom(city, sender)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return
    sendMessage(input.trim())
    setInput('')
  }

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSend()
  }

  const fmt = (iso: string) =>
    new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <Panel>
      <PanelHeader onClick={() => setOpen((v) => !v)}>
        <PanelTitle>
          <StatusDot $connected={connected} />
          💬 {city} Chat
        </PanelTitle>
        <ToggleIcon $open={open}>▲</ToggleIcon>
      </PanelHeader>

      {open && (
        <>
          <MessageList ref={listRef}>
            {messages.length === 0 && (
              <EmptyChat>No messages yet — say something!</EmptyChat>
            )}
            {messages.map((msg, i) => (
              <MessageRow key={i} $own={msg.isOwn}>
                {!msg.isOwn && <SenderName>{msg.sender}</SenderName>}
                <Bubble $own={msg.isOwn}>{msg.message}</Bubble>
                <Timestamp>{fmt(msg.timestamp)}</Timestamp>
              </MessageRow>
            ))}
          </MessageList>

          <InputRow>
            <ChatInput
              placeholder="Type a message…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
            />
            <SendBtn onClick={handleSend} disabled={!input.trim()}>
              <SendOutlined />
            </SendBtn>
          </InputRow>
        </>
      )}
    </Panel>
  )
}

export default ChatRoom
