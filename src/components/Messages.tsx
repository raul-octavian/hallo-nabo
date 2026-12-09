import { useEffect, useState } from 'react'
import { User, Post, Message } from '../types'
import { USERS, who, thread, fmtTime } from '../data'
import {
    Cancel,
    H2,
    List,
    Person,
    Av,
    Pi,
    Chip,
    Fl,
    Msgs,
    B,
    Ri,
    Empty,
    Bd,
    Who,
    WhoSmall,
} from './styles'

export function People({
    me,
    posts,
    onMessage,
}: {
    me: User
    posts: Post[]
    onMessage: (id: string) => void
}) {
    return (
        <>
            <H2>Neighbours</H2>
            <List>
                {USERS.filter(u => u.id !== me.id).map(u => {
                    const n = posts.filter(
                        p => p.authorId === u.id && !p.retired,
                    ).length
                    return (
                        <Person key={u.id}>
                            <Av big>{u.name[0]}</Av>
                            <Pi>
                                <b>{u.name}</b>
                                {u.role === 'admin' && <span> Admin</span>}
                                <Who on={u.role === 'admin'}>
                                    <WhoSmall>
                                        {u.floor} · {n} active
                                    </WhoSmall>
                                </Who>
                                <small>{n === 1 ? 'post' : 'posts'}</small>
                            </Pi>
                            <Chip s2 onClick={() => onMessage(u.id)}>
                                Message
                            </Chip>
                        </Person>
                    )
                })}
            </List>
        </>
    )
}

export function Inbox({ me, msgs }: { me: User; msgs: Message[] }) {
    const rows = USERS.filter(u => u.id !== me.id)
        .map(u => {
            const t = thread(msgs, me.id, u.id)
            return {
                u,
                last: t[t.length - 1],
                n: t.filter(m => m.recipientId === me.id && !m.isRead).length,
            }
        })
        .filter(r => r.last)
        .sort((a, b) => b.last.timestamp - a.last.timestamp)

    return (
        <>
            <H2>Messages</H2>
            {rows.length ? (
                <List>
                    {rows.map(r => (
                        <Person key={r.u.id}>
                            <Av big>{r.u.name[0]}</Av>
                            <Pi>
                                <b>{r.u.name}</b>
                                <small>
                                    {r.last.senderId === me.id ? 'You: ' : ''}
                                    {r.last.text.slice(0, 60)}
                                </small>
                            </Pi>
                            <Ri>
                                <small>{fmtTime(r.last.timestamp)}</small>
                                {r.n > 0 && <Bd>{r.n}</Bd>}
                            </Ri>
                        </Person>
                    ))}
                </List>
            ) : (
                <Empty>No messages yet. Find a neighbour under People.</Empty>
            )}
        </>
    )
}

export function Chat({
    me,
    other,
    msgs,
    onBack,
    onSend,
}: {
    me: User
    other: string
    msgs: Message[]
    onBack: () => void
    onSend: (to: string, text: string) => void
}) {
    const [text, setText] = useState('')
    const o = who(other)
    const t = thread(msgs, me.id, other)
    useEffect(() => {
        window.scrollTo(0, document.body.scrollHeight)
    }, [t.length])
    const send = () => {
        if (!text.trim()) {
            return
        }
        onSend(other, text.trim())
        setText('')
    }

    return (
        <>
            <Cancel onClick={onBack}>← Messages</Cancel>
            <H2>
                {o.name} <Fl>{o.floor}</Fl>
            </H2>
            <Msgs>
                {t.length ? (
                    t.map(m => (
                        <B me={m.senderId === me.id} key={m.id}>
                            {m.text}
                            <small>{fmtTime(m.timestamp)}</small>
                        </B>
                    ))
                ) : (
                    <Empty>No messages yet. Say hallo.</Empty>
                )}
            </Msgs>
            <Ri>
                <input
                    value={text}
                    maxLength={300}
                    placeholder="Write a message"
                    onChange={e => setText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && send()}
                />
                <Chip s2 onClick={send}>
                    Send
                </Chip>
            </Ri>
        </>
    )
}
