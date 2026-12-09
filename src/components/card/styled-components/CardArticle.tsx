import styled from '@emotion/styled'
import { css } from '@emotion/react'

export const CardArticle = styled('article')<{
    $announcement?: boolean
    $retired?: boolean
}>`
    position: relative;
    background: var(--card);
    color: var(--ink);
    border-radius: 6px;
    padding: 26px 18px 14px;
    box-shadow: 0 6px 16px var(--shadow-sm);
    transform: rotate(-1.5deg);

    ${({ $announcement }) =>
        $announcement &&
        css`
            background: var(--butter);
            color: var(--ink);
        `}

    ${({ $retired }) =>
        $retired &&
        css`
            opacity: 0.6;
            filter: grayscale(0.5);
        `}
        
    &:nth-child(even) {
        transform: rotate(1.5deg);
    }
`
