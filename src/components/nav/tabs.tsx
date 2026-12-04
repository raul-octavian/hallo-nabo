import { BoardIcon } from './icons/board-icon'
import { PeopleIcon } from './icons/people-icon'
import { NewIcon } from './icons/new-icon'
import { MsgsIcon } from './icons/msgs-icon'
import { MineIcon } from './icons/mine-icon'

type NavTab = {
    key: string
    label: string
    icon: React.ElementType
}

export const NAV_TABS: NavTab[] = [
    { key: 'board', label: 'Board', icon: BoardIcon },
    { key: 'people', label: 'People', icon: PeopleIcon },
    { key: 'new', label: 'Post', icon: NewIcon },
    { key: 'msgs', label: 'Messages', icon: MsgsIcon },
    { key: 'mine', label: 'My posts', icon: MineIcon },
]
