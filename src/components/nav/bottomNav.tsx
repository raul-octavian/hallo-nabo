import styled from '@emotion/styled'
import { css } from '@emotion/react'
import { BottomTabItem } from './header/styledComponents'
import { NAV_TABS } from './tabs'
import { Badge } from './badge'
import { TabKey } from '../../types'

const rootCss = css({
    position: 'fixed',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 9,
    background: 'var(--card)',
    borderTop: '1.5px solid var(--line)',
    padding: '6px 12px calc(6px + env(safe-area-inset-bottom, 0px))',
    '@media (min-width: 961px)': {
        display: 'none',
    },
})

export const Root = styled('div')(rootCss)

const innerCss = css({
    maxWidth: 480,
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    alignItems: 'end',
    '@media (min-width: 961px)': {
        display: 'none',
    },
})

export const Inner = styled('div')(innerCss)

type BottomNavProps = {
    tab: TabKey
    unread: number
    onGo: (k: TabKey) => void
}

export const BottomNav = ({ tab, unread, onGo }: BottomNavProps) => {
    return (
        <Root className="bnav">
            <Inner>
                {NAV_TABS.map(navTab => {
                    const Icon = navTab.icon
                    return (
                        <BottomTabItem
                            key={navTab.key}
                            $active={tab === navTab.key}
                            $isNew={navTab.key === 'new'}
                            onClick={() => onGo(navTab.key)}
                        >
                            <span className="ic">
                                <Icon />
                                {navTab.key === 'msgs' && (
                                    <Badge unreadMessages={unread} />
                                )}
                            </span>
                            {navTab.label}
                        </BottomTabItem>
                    )
                })}
            </Inner>
        </Root>
    )
}
