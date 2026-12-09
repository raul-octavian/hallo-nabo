import { TopTabItem } from './header/styledComponents/topTabItem'
import styled from '@emotion/styled'
import { css } from '@emotion/react'
import { NAV_TABS } from './tabs'
import { Badge } from './badge'
import { TabKey } from '../../types'

type TopNavProps = {
    tab: TabKey
    unread: number
    onGo: (k: TabKey) => void
}

const topNavCss = css({
    '@media (min-width: 961px)': {
        display: 'flex',
    },
    display: 'none',
    padding: '5px 10px',
    gap: '10px',
})

export const TopNavRoot = styled('nav')(topNavCss)

export const TopNav = ({ tab, unread, onGo }: TopNavProps) => {
    // Place the "New" post action first in the top nav
    const orderedTabs = [
        ...NAV_TABS.filter(t => t.key === 'new'),
        ...NAV_TABS.filter(t => t.key !== 'new'),
    ]

    return (
        <TopNavRoot className="tnav">
            {orderedTabs.map(navTab => {
                const isNew = navTab.key === 'new'
                return (
                    <TopTabItem
                        key={navTab.key}
                        $active={tab === navTab.key}
                        $primary={isNew}
                        onClick={() => onGo(navTab.key)}
                    >
                        <span className="ic">
                            {navTab.key === 'msgs' && (
                                <Badge unreadMessages={unread} />
                            )}
                        </span>
                        {isNew ? 'New' : navTab.label}{' '}
                    </TopTabItem>
                )
            })}
        </TopNavRoot>
    )
}
