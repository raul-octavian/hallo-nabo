import { TabKey } from '../../types'
import { useApp } from '../../context/AppContext'
import Compose from '../Compose'
import { People, Inbox, Chat } from '../Messages'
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
            <People me={me!} posts={posts} onMessage={onMessage} />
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
        msgs: (
            <Inbox me={me!} msgs={msgs} onOpen={onMessage} />
        ),
        chat: (
            <Chat
                key={chatWith}
                me={me!}
                other={chatWith || ''}
                msgs={msgs}
                onBack={onBackToInbox}
                onSend={onSendMessage}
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