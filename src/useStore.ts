import { useEffect, useState } from 'react'
import { seedPosts, seedMsgs } from './data'
import {
    type Post,
    type Actions,
    type StoreState,
    STORE_VERSION,
} from './types'

const KEY = 'hallo-nabo-v2'

function load(): StoreState {
    try {
        const j = JSON.parse(localStorage.getItem(KEY) || 'null')
        if (j && j.version === STORE_VERSION) {
            return {
                ...j,
                actions: {} as Actions,
            }
        }
    } catch {}
    const posts = seedPosts()
    const msgs = seedMsgs()
    return {
        version: STORE_VERSION,
        user: 'anna',
        posts,
        msgs,
        actions: {} as Actions,
    }
}

// All app data lives here for now (browser storage). Swap this hook for a real API later.
export function useStore() {
    const [s, setS] = useState<StoreState>(load)
    useEffect(() => {
        try {
            localStorage.setItem(KEY, JSON.stringify(s))
        } catch {}
    }, [s])

    const up = (fn: (prev: StoreState) => StoreState) =>
        setS(prev => fn(structuredClone(prev)))
    const post = (d: StoreState, id: number): Post | undefined =>
        d.posts.find(p => p.id === id)

    const actions: Actions = {
        login: id =>
            up(d => {
                d.user = id
                return d
            }),
        logout: () =>
            up(d => {
                d.user = null
                return d
            }),
        cycleStatus: id =>
            up(d => {
                const p = post(d, id)
                if (p) {
                    p.status = ((p.status ?? 0) + 1) % 3
                }
                return d
            }),
        toggleWant: id =>
            up(d => {
                const p = post(d, id)
                if (!p) {
                    return d
                }
                p.interestedUsers = p.interestedUsers || []
                const userId = d.user ?? ''
                const i = p.interestedUsers.indexOf(userId)
                if (i < 0) {
                    p.interestedUsers.push(userId)
                } else p.interestedUsers.splice(i, 1)
                return d
            }),
        setRetired: (id, ret) =>
            up(d => {
                const p = post(d, id)
                if (p) {
                    p.retired = ret
                }
                return d
            }),
        addReply: (id, t) =>
            up(d => {
                const p = post(d, id)
                if (p) {
                    p.replies.push({ authorId: d.user ?? '', text: t })
                }
                return d
            }),
        addPost: data =>
            up(d => {
                const userId = d.user ?? ''
                const p: Post = {
                    id: Date.now(),
                    kind: data.kind,
                    authorId: userId,
                    title: data.title,
                    body: data.body,
                    timestamp: Date.now(),
                    replies: [],
                }
                if (p.kind === 'notice') {
                    p.status = 0
                }
                if (p.kind === 'swap') {
                    p.price = data.price ?? 0
                    p.interestedUsers = []
                }
                d.posts.unshift(p)
                return d
            }),
        editPost: (id, data) =>
            up(d => {
                const p = post(d, id)
                if (p) {
                    p.title = data.title
                    p.body = data.body
                    p.edited = true
                    if (p.kind === 'swap') {
                        p.price = data.price ?? 0
                    }
                }
                return d
            }),
        send: (to, t) =>
            up(d => {
                const userId = d.user ?? ''
                d.msgs.push({
                    id: Date.now(),
                    senderId: userId,
                    recipientId: to,
                    text: t,
                    timestamp: Date.now(),
                    isRead: false,
                })
                return d
            }),
        markRead: other =>
            up(d => {
                d.msgs.forEach(m => {
                    if (m.senderId === other && m.recipientId === d.user) {
                        m.isRead = true
                    }
                })
                return d
            }),
    }
    return { ...s, actions }
}
