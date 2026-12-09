import styled from '@emotion/styled'
import { css } from '@emotion/react'

export const PostTitle = styled('h3')<{ $announcement?: boolean }>`
    font:
        600 26px/1.1 Caveat,
        cursive;
    margin: 6px 0;

    ${({ $announcement }) =>
        $announcement &&
        css`
            font-size: 30px;
        `}
`
