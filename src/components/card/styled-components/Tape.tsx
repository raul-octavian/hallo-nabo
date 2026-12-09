import styled from '@emotion/styled'
import { css } from '@emotion/react'

export const Tape = styled('span')<{ $announcement?: boolean }>`
    position: absolute;
    top: -10px;
    left: 50%;
    width: 70px;
    height: 20px;
    background: var(--tape-bg);
    transform: translateX(-50%) rotate(-3deg);

    ${({ $announcement }) =>
        $announcement &&
        css`
            background: var(--tape-ann-bg);
        `}
`
