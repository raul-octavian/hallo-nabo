import { TabKey } from '../../types'
import { useApp } from '../../context/AppContext'
import Compose from '../Compose'
import { People } from '../People'
import { Inbox } from '../Inbox'
import { Chat } from '../Chat'
import Feed from '../Feed'

export function TabBody() {
    const {
        tab,
        me,
        posts,
        msgs,
        unread,
        filter,
        setFilter,
        openId,
        setOpenId,
        editing,
        actions,
        onEdit,
        onMessage,
        onInbox,
        onCancelNew,
        chatWith,
        onBackToInbox,
        onSendMessage,
    } = useApp()

    const tabComponentMap: Record<TabKey, JSX.Element> = {
        board: (
            <Feed
                mine={false}
                posts={posts}
                me={me!}
                unread={unread}
                filter={filter}
                setFilter={setFilter}
                openId={openId}
                setOpenId={setOpenId}
                actions={actions}
                onEdit={onEdit}
                onMessage={onMessage}
                onInbox={onInbox}
            />
        ),
        people: (
            <People
                currentUser={me!}
                posts={posts}
                onSelectMessage={onMessage}
            />
        ),
        new: (
            <Compose
                key={editing ? editing.id : 'new'}
                editing={editing}
                isAdmin={me?.role === 'admin'}
                onSave={actions.addPost}
                onCancel={onCancelNew}
            />
        ),
        msgs: <Inbox currentUser={me!} messages={msgs} />,
        chat: (
            <Chat
                key={chatWith}
                currentUser={me!}
                otherUserId={chatWith || ''}
                messages={msgs}
                onBack={onBackToInbox}
                onSendMessage={onSendMessage}
            />
        ),
        mine: (
            <Feed
                mine={true}
                posts={posts}
                me={me!}
                unread={unread}
                filter={filter}
                setFilter={setFilter}
                openId={openId}
                setOpenId={setOpenId}
                actions={actions}
                onEdit={onEdit}
                onMessage={onMessage}
                onInbox={onInbox}
            />
        ),
    }

    return <>{tabComponentMap[tab]}</>
}
