import { useState } from 'react'

export default function Compose({ editing, isAdmin, onSave, onCancel }) {
    const [kind, setKind] = useState(editing ? editing.kind : 'notice')
    const [title, setTitle] = useState(editing ? editing.title : '')
    const [body, setBody] = useState(editing ? editing.body : '')
    const [price, setPrice] = useState(
        editing && editing.price != null ? String(editing.price) : '',
    )
    const kinds = [
        ['notice', 'Notice'],
        ['swap', 'Swap & sell'],
        ...(isAdmin ? [['ann', 'Announcement']] : []),
    ]

    const submit = () => {
        if (!title.trim()) {
            return
        }
        onSave({
            kind,
            title: title.trim(),
            body: body.trim(),
            price: Math.max(0, +price || 0),
        })
    }

    return (
        <>
            <h2>{editing ? 'Edit your post' : 'Pin something'}</h2>
            <div className="form">
                {!editing && (
                    <div className="seg">
                        {kinds.map(([id, l]) => (
                            <button
                                key={id}
                                className={`tab ${kind === id ? 'on' : ''}`}
                                onClick={() => setKind(id)}
                            >
                                {l}
                            </button>
                        ))}
                    </div>
                )}
                <input
                    value={title}
                    maxLength={60}
                    placeholder="Short title"
                    onChange={e => setTitle(e.target.value)}
                />
                <textarea
                    rows={3}
                    value={body}
                    maxLength={240}
                    placeholder="What do the neighbours need to know?"
                    onChange={e => setBody(e.target.value)}
                />
                {kind === 'swap' && (
                    <input
                        type="number"
                        min="0"
                        value={price}
                        placeholder="Price in kr (0 = free)"
                        onChange={e => setPrice(e.target.value)}
                    />
                )}
                <button className="go" onClick={submit}>
                    {editing ? 'Save changes' : 'Pin it to the board'}
                </button>
                <button className="cancel" onClick={onCancel}>
                    Cancel
                </button>
            </div>
        </>
    )
}
