import styled from '@emotion/styled'
import { css } from '@emotion/react'

export const ReplyItem = styled('div')<{ $even?: boolean }>`
    background: var(--butter);
    color: var(--ink);
    padding: 8px 10px;
    border-radius: 4px;
    font:
        600 20px/1.1 Caveat,
        cursive;
    transform: rotate(-0.8deg);

    ${({ $even }) =>
        $even &&
        css`
            transform: rotate(0.8deg);
            background: var(--reply-even-bg);
        `}
`
