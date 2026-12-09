import styled from '@emotion/styled'
import { css } from '@emotion/react'

type BadgeSpanProps = {
    unreadMessages?: number
}

const badgeCss = css({
    display: 'inline-flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    minWidth: 16,
    minHeight: 16,
    top: -2,
    right: -2,
    borderRadius: 8,
    background: 'var(--brick)',
    color: '#fff',
    font: '800 10px/10px Nunito, sans-serif',
    textAlign: 'center',
    verticalAlign: 1,
})

export const BadgeSpan = styled('span')(badgeCss)

export const Badge = ({ unreadMessages }: BadgeSpanProps) => {
    if (!unreadMessages) {
        return null
    }

    return <BadgeSpan>{unreadMessages}</BadgeSpan>
}
