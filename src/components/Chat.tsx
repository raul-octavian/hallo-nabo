import { useEffect, useState } from 'react'
import { User } from '../types'
import { USERS } from '../data'
import { Cancel, H2, Msgs, B, Ri, Empty, Fl, Chip } from './styles'

export function Chat({
    currentUser,
    otherUserId,
    messages,
    onBack,
    onSendMessage,
}: {
    currentUser: User
    otherUserId: string
    messages: readonly {
        senderId: string
        recipientId: string
        text: string
        timestamp: number
    }[]
    onBack: () => void
    onSendMessage: (to: string, text: string) => void
}) {
    const conversationPartner = USERS.find(u => u.id === otherUserId)!
    const conversationMessages = messages
        .filter(
            m =>
                m.senderId === currentUser.id ||
                m.recipientId === currentUser.id,
        )
        .sort((a, b) => a.timestamp - b.timestamp)

    const [inputText, setInputText] = useState('')

    useEffect(() => {
        window.scrollTo(0, document.body.scrollHeight)
    }, [conversationMessages.length])

    const sendMessage = () => {
        if (!inputText.trim()) {
            return
        }
        onSendMessage(otherUserId, inputText.trim())
        setInputText('')
    }

    return (
        <>
            <Cancel onClick={onBack}>← Messages</Cancel>
            <H2>
                {conversationPartner.name} <Fl>{conversationPartner.floor}</Fl>
            </H2>
            <Msgs>
                {conversationMessages.length ? (
                    conversationMessages.map(message => (
                        <B
                            key={message.senderId}
                            me={message.senderId === currentUser.id}
                        >
                            {message.text}
                            <small>
                                {fmtTimeByTimestamp(message.timestamp)}
                            </small>
                        </B>
                    ))
                ) : (
                    <Empty>No messages yet. Say hallo.</Empty>
                )}
            </Msgs>
            <Ri>
                <input
                    value={inputText}
                    maxLength={300}
                    placeholder="Write a message"
                    onChange={e => setInputText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && sendMessage()}
                />
                <Chip onClick={sendMessage}>Send</Chip>
            </Ri>
        </>
    )
}

function fmtTimeByTimestamp(timestamp: number): string {
    const date = new Date(timestamp)
    return date.toLocaleString()
}
