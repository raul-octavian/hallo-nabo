import { FILTERS } from '../data'
import Card from './card/card'

export function Feed({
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
}) {
    const list = posts
        .filter(p => (mine ? p.authorId === me.id : !p.retired))
        .filter(p => filter === 'all' || p.kind === filter)
        .sort((a, b) =>
            mine
                ? !!a.retired - !!b.retired || b.timestamp - a.timestamp
                : (b.kind === 'ann') - (a.kind === 'ann') || b.timestamp - a.timestamp,
        )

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
                            onToggleOpen={id => setOpenId(openId === id ? null : id)}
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
