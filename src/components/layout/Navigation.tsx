import { TabKey, User } from '../../types'
import { Header } from '../nav/header/header'
import { TopNav } from '../nav/topNav'
import { BottomNav } from '../nav/bottomNav'

export interface NavigationProps {
    me: User | null
    unread: number
    menu: boolean
    onMenu: () => void
    onBell: () => void
    onSignOut: () => void
    tab: TabKey
    onGo: (tab: TabKey) => void
}

export function Navigation({
    me,
    unread,
    menu,
    onMenu,
    onBell,
    onSignOut,
    tab,
    onGo,
}: NavigationProps) {
    return (
        <>
            <Header
                me={me!}
                unread={unread}
                menu={menu}
                onMenu={onMenu}
                onBell={onBell}
                onSignOut={onSignOut}
            />
            <TopNav tab={tab} unread={unread} onGo={onGo} />
            <BottomNav tab={tab} unread={unread} onGo={onGo} />
        </>
    )
}
