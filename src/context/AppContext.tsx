import {
    createContext,
    useContext,
    useState,
    useCallback,
    useEffect,
    ReactNode,
} from 'react'
import {
    type User,
    type Post,
    type Message,
    type Actions,
    TabKey,
} from '../types'
import { who } from '../data'
import { useStore } from '../useStore'

interface AppContextType {
    user: string | null
    me: User | null
    posts: Post[]
    msgs: Message[]
    actions: Actions
    tab: TabKey
    setTab: (tab: TabKey) => void
    chatWith: string | null
    setChatWith: (id: string | null) => void
    filter: string
    setFilter: (filter: string) => void
    openId: number | null
    setOpenId: (id: number | null) => void
    editing: Post | null
    setEditing: (post: Post | null) => void
    menu: boolean
    setMenu: (open: boolean) => void
    unread: number
    chatUnread: boolean
    go: (tab: TabKey) => void
    openChat: (id: string) => void
    editPost: (post: Post) => void
    savePost: (data: {
        kind: Post['kind']
        title: string
        body: string
        price?: number
    }) => void
    signOut: () => void
    toggleMenu: () => void
    onEdit: (post: Post) => void
    onMessage: (userId: string) => void
    onInbox: () => void
    onCancelNew: () => void
    onBackToInbox: () => void
    onSendMessage: (to: string, text: string) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
    const { user, posts, msgs, actions } = useStore()
    const me = user ? who(user) : null

    // Navigation state
    const [tab, setTab] = useState<TabKey>('board')
    const [chatWith, setChatWith] = useState<string | null>(null)
    const [filter, setFilter] = useState<string>('all')
    const [openId, setOpenId] = useState<number | null>(null)
    const [editing, setEditing] = useState<Post | null>(null)
    const [menu, setMenu] = useState<boolean>(false)

    // Computed values
    const unread = msgs.filter(m => m.recipientId === user && !m.isRead).length
    const chatUnread = msgs.some(
        m => m.senderId === chatWith && m.recipientId === user && !m.isRead,
    )

    // Mark messages as read when opening a chat
    useEffect(() => {
        if (user && tab === 'chat' && chatUnread) {
            actions.markRead(chatWith!)
        }
    }, [tab, chatWith, chatUnread, user, actions])

    // Close the account menu when clicking elsewhere
    useEffect(() => {
        if (!menu) return

        const handleClick = (e: MouseEvent) => {
            const target = e.target as Element | null
            if (!target?.closest('.menu, .me')) {
                setMenu(false)
            }
        }

        document.addEventListener('click', handleClick)
        return () => document.removeEventListener('click', handleClick)
    }, [menu])

    const go = useCallback((nextTab: TabKey) => {
        setTab(nextTab)
        setEditing(null)
        setOpenId(null)
        setMenu(false)
        setChatWith(null)
        window.scrollTo(0, 0)
    }, [])

    const openChat = useCallback((id: string) => {
        setChatWith(id)
        setTab('chat')
        window.scrollTo(0, 0)
    }, [])

    const editPost = useCallback((post: Post) => {
        setEditing(post)
        setTab('new')
        window.scrollTo(0, 0)
    }, [])

    const savePost = useCallback(
        (data: {
            kind: Post['kind']
            title: string
            body: string
            price?: number
        }) => {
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
        },
        [actions, editing],
    )

    const signOut = useCallback(() => {
        actions.logout()
        go('board')
    }, [actions, go])

    const toggleMenu = useCallback(() => setMenu(prev => !prev), [])

    const onEdit = useCallback((post: Post) => {
        setEditing(post)
        setTab('new')
        window.scrollTo(0, 0)
    }, [])

    const onMessage = useCallback((userId: string) => {
        setChatWith(userId)
        setTab('chat')
        window.scrollTo(0, 0)
    }, [])

    const onInbox = useCallback(() => {
        setTab('msgs')
        window.scrollTo(0, 0)
    }, [])

    const onCancelNew = useCallback(() => {
        setEditing(null)
        go(editing ? 'mine' : 'board')
    }, [editing, go])

    const onBackToInbox = useCallback(() => {
        setTab('msgs')
        window.scrollTo(0, 0)
    }, [])

    const onSendMessage = useCallback(
        (to: string, text: string) => {
            actions.send(to, text)
            go('msgs')
        },
        [actions, go],
    )

    const value: AppContextType = {
        user,
        me,
        posts,
        msgs,
        actions,
        tab,
        setTab,
        chatWith,
        setChatWith,
        filter,
        setFilter,
        openId,
        setOpenId,
        editing,
        setEditing,
        menu,
        setMenu,
        unread,
        chatUnread,
        go,
        openChat,
        editPost,
        savePost,
        signOut,
        toggleMenu,
        onEdit,
        onMessage,
        onInbox,
        onCancelNew,
        onBackToInbox,
        onSendMessage,
    }

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
    const context = useContext(AppContext)
    if (!context) {
        throw new Error('useApp must be used within an AppProvider')
    }
    return context
}
