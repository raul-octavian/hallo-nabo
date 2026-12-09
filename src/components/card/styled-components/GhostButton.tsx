import styled from '@emotion/styled'
import { css } from '@emotion/react'

export const GhostButton = styled('button')<{ $on?: boolean }>`
    padding: 6px 10px;
    border-radius: 99px;
    background: transparent;
    border: none;
    font-weight: 800;
    font-size: 13px;
    opacity: 0.85;
    cursor: pointer;
    color: inherit;

    ${({ $on }) =>
        $on &&
        css`
            background: var(--teal);
            color: #fff;
            opacity: 1;
        `}
`
