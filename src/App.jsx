import { useEffect, useState } from 'react'
import { useStore } from './useStore'
import { USERS, who } from './data'
import Feed from './components/Feed'
import Compose from './components/Compose'
import { People, Inbox, Chat } from './components/Messages'
import {Header} from './components/nav/header/header'
import {TopNav} from './components/nav/topNav'
import {BottomNav} from './components/nav/bottomNav'

function Login({ onPick }) {
    return (
        <div className="wrap">
            <div className="hero">
                <div className="logo">Hallo Nabo</div>
                <h1>Hallo, neighbour.</h1>
                <p>
                    Test accounts: pick a neighbour to sign in as. There is no
                    password in the demo.
                </p>
                {USERS.map(u => (
                    <button
                        key={u.id}
                        className="who card"
                        onClick={() => onPick(u.id)}
                    >
                        <span>
                            {u.name}
                            <small>{u.floor}</small>
                        </span>
                        {u.role === 'admin' && (
                            <span className="badge">Admin</span>
                        )}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default function App() {
    const { user, posts, msgs, actions } = useStore()
    const [tab, setTab] = useState('board') // board | people | new | msgs | chat | mine
    const [chatWith, setChatWith] = useState(null)
    const [filter, setFilter] = useState('all')
    const [openId, setOpenId] = useState(null)
    const [editing, setEditing] = useState(null)
    const [menu, setMenu] = useState(false)

    const unread = msgs.filter(m => m.recipientId === user && !m.isRead).length
    const chatUnread = msgs.some(
        m => m.senderId === chatWith && m.recipientId === user && !m.isRead,
    )

    // Opening a conversation marks its messages as read
    useEffect(() => {
        if (user && tab === 'chat' && chatUnread) { actions.markRead(chatWith); }
    }, [tab, chatWith, chatUnread, user])

    // Close the account menu when clicking elsewhere
    useEffect(() => {
        if (!menu) { return; }
        const close = e => {
            if (!e.target.closest('.menu, .me')) { setMenu(false); }
        }
        document.addEventListener('click', close)
        return () => document.removeEventListener('click', close)
    }, [menu])

    const go = t => {
        setTab(t)
        setEditing(null)
        setOpenId(null)
        setMenu(false)
        setChatWith(null)
        window.scrollTo(0, 0)
    }
    const openChat = id => {
        setChatWith(id)
        setTab('chat')
        window.scrollTo(0, 0)
    }
    const edit = p => {
        setEditing(p)
        setTab('new')
        window.scrollTo(0, 0)
    }
    const save = data => {
        if (editing) {
            actions.editPost(editing.id, data)
            setEditing(null)
            setTab('mine')
        } else {
            actions.addPost(data)
            setFilter('all')
            setTab('board')
        }
        window.scrollTo(0, 0)
    }
    const signOut = () => {
        actions.logout()
        go('board')
    }

    if (!user)
        return (
            <Login
                onPick={id => {
                    actions.login(id)
                    go('board')
                }}
            />
        )
    const me = who(user)

    let body
    if (tab === 'new')
        body = (
            <Compose
                key={editing ? editing.id : 'new'}
                editing={editing}
                isAdmin={me.role === 'admin'}
                onSave={save}
                onCancel={() => go(editing ? 'mine' : 'board')}
            />
        )
    else if (tab === 'people')
        body = <People me={me} posts={posts} onMessage={openChat} />
    else if (tab === 'msgs')
        body = <Inbox me={me} msgs={msgs} onOpen={openChat} />
    else if (tab === 'chat')
        body = (
            <Chat
                key={chatWith}
                me={me}
                other={chatWith}
                msgs={msgs}
                onBack={() => go('msgs')}
                onSend={actions.send}
            />
        )
    else
        body = (
            <Feed
                mine={tab === 'mine'}
                posts={posts}
                me={me}
                unread={unread}
                filter={filter}
                setFilter={setFilter}
                openId={openId}
                setOpenId={setOpenId}
                actions={actions}
                onEdit={edit}
                onMessage={openChat}
                onInbox={() => go('msgs')}
            />
        )

    return (
        <>
            <div className="wrap">
                <Header
                    me={me}
                    unread={unread}
                    menu={menu}
                    onMenu={() => setMenu(!menu)}
                    onBell={() => go('msgs')}
                    onSignOut={signOut}
                />
                <TopNav tab={tab} unread={unread} onGo={go} />
                {body}
            </div>
            <BottomNav tab={tab} unread={unread} onGo={go} />
        </>
    )
}
