import { User } from '../types'
import { USERS } from '../data'
import { List, Person, Av, Pi, Ri, Empty } from './styles'

export function Inbox({
    currentUser,
    messages,
}: {
    currentUser: User
    messages: readonly {
        senderId: string
        recipientId: string
        text: string
        timestamp: number
        isRead: boolean
    }[]
}) {
    const conversationPartners = USERS.filter(u => u.id !== currentUser.id)
        .map(u => {
            const lastMessage = messages
                .filter(
                    m =>
                        (m.senderId === u.id || m.recipientId === u.id) &&
                        !m.isRead,
                )
                .sort((a, b) => b.timestamp - a.timestamp)[0]
            return {
                user: u,
                lastMessage,
                unreadCount: messages.filter(
                    m => m.recipientId === currentUser.id && !m.isRead,
                ).length,
            }
        })
        .filter(p => p.lastMessage)

    return (
        <List>
            {conversationPartners.map(partner => (
                <Person key={partner.user.id}>
                    <Av>{partner.user.name[0]}</Av>
                    <Pi>
                        <b>{partner.user.name}</b>
                        <br />
                        <small>
                            {partner.lastMessage?.senderId === currentUser.id
                                ? 'You: '
                                : ''}
                            {partner.lastMessage?.text.slice(0, 60)}
                        </small>
                    </Pi>
                    <Ri>
                        <small>
                            {fmtTimeByTimestamp(partner.lastMessage!.timestamp)}
                        </small>
                        {partner.unreadCount > 0 && (
                            <span>{partner.unreadCount}</span>
                        )}
                    </Ri>
                </Person>
            ))}
            {conversationPartners.length === 0 && (
                <Empty>No messages yet. Find a neighbour under People.</Empty>
            )}
        </List>
    )
}

function fmtTimeByTimestamp(timestamp: number): string {
    const date = new Date(timestamp)
    return date.toLocaleString()
}
