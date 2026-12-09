import styled from '@emotion/styled'
import { css } from '@emotion/react'

export const StatusChip = styled('button')<{
    $status?: number
    $disabled?: boolean
}>`
    padding: 8px 13px;
    border-radius: 99px;
    font-weight: 800;
    font-size: 13px;
    background: var(--butter);
    color: var(--ink);
    border: 1.5px solid transparent;
    cursor: pointer;

    ${({ $status }) =>
        $status === 1 &&
        css`
            background: transparent;
            border-color: var(--teal);
            color: var(--teal);
        `}

    ${({ $status }) =>
        $status === 2 &&
        css`
            background: var(--teal);
            color: #fff;
        `}

    ${({ $disabled }) =>
        $disabled &&
        css`
            cursor: default;
            opacity: 0.6;
        `}
`
