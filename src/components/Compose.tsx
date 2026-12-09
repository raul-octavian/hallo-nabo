import { useState } from 'react'
import { Post } from '../types'
import { Tab, Go, Cancel, Form, Seg } from './styles'

type Kind = 'ann' | 'notice' | 'swap'

export default function Compose({
    editing,
    isAdmin,
    onSave,
    onCancel,
}: {
    editing?: Post | null
    isAdmin: boolean
    onSave: (data: {
        kind: Post['kind']
        title: string
        body: string
        price?: number
    }) => void
    onCancel: () => void
}) {
    const [kind, setKind] = useState<Kind>(editing ? editing.kind : 'notice')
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
            <Form>
                {!editing && (
                    <Seg>
                        {kinds.map(([id, l]) => (
                            <Tab
                                active={kind === (id as Kind)}
                                key={id}
                                onClick={() => setKind(id as Kind)}
                            >
                                {l}
                            </Tab>
                        ))}
                    </Seg>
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
                <Go onClick={submit}>
                    {editing ? 'Save changes' : 'Pin it to the board'}
                </Go>
                <Cancel onClick={onCancel}>Cancel</Cancel>
            </Form>
        </>
    )
}
