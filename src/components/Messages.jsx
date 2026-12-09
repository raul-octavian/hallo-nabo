import { useEffect, useState } from 'react'
import { USERS, who, thread, fmtTime } from '../data'

export function People({ me, posts, onMessage }) {
    return (
        <>
            <h2>Neighbours</h2>
            <div className="list">
                {USERS.filter(u => u.id !== me.id).map(u => {
                    const n = posts.filter(
                        p => p.authorId === u.id && !p.retired,
                    ).length
                    return (
                        <div key={u.id} className="person">
                            <span className="av big">{u.name[0]}</span>
                            <div className="pi">
                                <b>{u.name}</b>
                                {u.role === 'admin' && (
                                    <>
                                        {' '}
                                        <span className="badge">Admin</span>
                                    </>
                                )}
                                <small>
                                    {u.floor} · {n} active{' '}
                                    {n === 1 ? 'post' : 'posts'}
                                </small>
                            </div>
                            <button
                                className="chip s2"
                                onClick={() => onMessage(u.id)}
                            >
                                Message
                            </button>
                        </div>
                    )
                })}
            </div>
        </>
    )
}

export function Inbox({ me, msgs, onOpen }) {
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
            <h2>Messages</h2>
            {rows.length ? (
                <div className="list">
                    {rows.map(r => (
                        <button
                            key={r.u.id}
                            className="person"
                            onClick={() => onOpen(r.u.id)}
                        >
                            <span className="av big">{r.u.name[0]}</span>
                            <div className="pi">
                                <b>{r.u.name}</b>
                                <small>
                                    {r.last.senderId === me.id ? 'You: ' : ''}
                                    {r.last.text.slice(0, 60)}
                                </small>
                            </div>
                            <div className="rt">
                                <small>{fmtTime(r.last.timestamp)}</small>
                                {r.n > 0 && <span className="bd">{r.n}</span>}
                            </div>
                        </button>
                    ))}
                </div>
            ) : (
                <div className="empty">
                    No messages yet. Find a neighbour under People.
                </div>
            )}
        </>
    )
}

export function Chat({ me, other, msgs, onBack, onSend }) {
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
            <button className="cancel" onClick={onBack}>
                ← Messages
            </button>
            <h2>
                {o.name} <small className="fl">{o.floor}</small>
            </h2>
            <div className="msgs">
                {t.length ? (
                    t.map(m => (
                        <div
                            key={m.id}
                            className={`b ${m.senderId === me.id ? 'me' : ''}`}
                        >
                            {m.text}
                            <small>{fmtTime(m.timestamp)}</small>
                        </div>
                    ))
                ) : (
                    <div className="empty">No messages yet. Say hallo.</div>
                )}
            </div>
            <div className="ri">
                <input
                    value={text}
                    maxLength={300}
                    placeholder="Write a message"
                    onChange={e => setText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && send()}
                />
                <button className="chip s2" onClick={send}>
                    Send
                </button>
            </div>
        </>
    )
}
