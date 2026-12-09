export type User = {
    id: string
    name: string
    floor: string
    role: 'resident' | 'admin'
}

export type Reply = {
    authorId: string
    text: string
}

export type Post = {
    id: number
    kind: 'ann' | 'notice' | 'swap'
    authorId: string
    title: string
    body: string
    timestamp: number
    replies: Reply[]
    status?: number
    price?: number
    interestedUsers?: string[]
    retired?: boolean
    edited?: boolean
}

export type Message = {
    id: number
    senderId: string
    recipientId: string
    text: string
    timestamp: number
    isRead: boolean
}

export type Actions = {
    login: (id: string) => void
    logout: () => void
    cycleStatus: (id: number) => void
    toggleWant: (id: number) => void
    setRetired: (id: number, retired: boolean) => void
    addReply: (id: number, text: string) => void
    addPost: (data: {
        kind: Post['kind']
        title: string
        body: string
        price?: number
    }) => void
    editPost: (
        id: number,
        data: { title: string; body: string; price?: number },
    ) => void
    send: (to: string, text: string) => void
    markRead: (other: string) => void
}

export type StoreState = {
    version: number
    user: string | null
    posts: Post[]
    msgs: Message[]
    actions: Actions
}

export const STORE_VERSION = 2

export type TabKey = 'board' | 'people' | 'new' | 'msgs' | 'chat' | 'mine'

export type NavTab = {
    key: TabKey
    label: string
}

export type Filter = 'all' | 'notice' | 'swap' | 'ann'

export const DAY = 864e5
export const STATUS = ['Received', 'Seen', 'Done'] as const
export const FILTERS: [Filter, string][] = [
    ['all', 'All'],
    ['notice', 'Notices'],
    ['swap', 'Swap & sell'],
    ['ann', 'Announcements'],
]
