import { type Post, type User } from '../types'
import { Card } from '../components/card/card'
import { FILTERS } from '../data'

export default function Feed({
    mine,
    posts,
    me,
    unread,
    filter,
    setFilter,
    openId,
    setOpenId,
    actions,
    onEdit,
    onMessage,
    onInbox,
}: {
    mine: boolean
    posts: Post[]
    me: User
    unread: number
    filter: string
    setFilter: (filter: string) => void
    openId: number | null
    setOpenId: (id: number | null) => void
    actions: any
    onEdit: any
    onMessage: any
    onInbox: any
}) {
    const list = posts
        .filter(p => (mine ? p.authorId === me.id : !p.retired))
        .filter(p => filter === 'all' || p.kind === filter)
        .sort((a: Post, b: Post) => {
            const aRetired = a.retired ? 1 : 0
            const bRetired = b.retired ? 1 : 0
            return mine
                ? aRetired - bRetired || b.timestamp - a.timestamp
                : (b.kind === 'ann' ? 1 : 0) - (a.kind === 'ann' ? 1 : 0) ||
                      b.timestamp - a.timestamp
        })

    return (
        <>
            <h2>{mine ? 'My posts' : 'The board'}</h2>
            {!mine && unread > 0 && (
                <button className="banner" onClick={onInbox}>
                    You have {unread} new{' '}
                    {unread === 1 ? 'message' : 'messages'}. Read{' '}
                    {unread === 1 ? 'it' : 'them'}
                </button>
            )}
            <div className="flt">
                {FILTERS.map(([k, l]) => (
                    <button
                        key={k}
                        className={`tab ${filter === k ? 'on' : ''}`}
                        onClick={() => setFilter(k)}
                    >
                        {l}
                    </button>
                ))}
            </div>
            {list.length ? (
                <div className="grid">
                    {list.map(p => (
                        <Card
                            key={p.id}
                            post={p}
                            currentUser={me}
                            isOpen={openId === p.id}
                            onToggleOpen={id =>
                                setOpenId(openId === id ? null : (id as number))
                            }
                            actions={actions}
                            onEditPost={onEdit}
                            onMessageUser={onMessage}
                        />
                    ))}
                </div>
            ) : (
                <div className="empty">
                    {mine
                        ? 'Nothing here yet. Tap + to pin your first post.'
                        : 'Nothing here yet. Be the first to pin something.'}
                </div>
            )}
            <div className="demo">
                Demo building with sample data. Saved only in this browser.
            </div>
        </>
    )
}
