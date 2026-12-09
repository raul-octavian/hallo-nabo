import styled, { css } from 'styled-components'

const TopTabItem = styled.button<{
    $active: boolean
    onClick?: () => void
    $primary?: boolean
}>`
    flex: none;
    position: relative;
    white-space: nowrap;
    padding: 9px 15px;
    border-radius: 99px;
    background: var(--card);
    border: 1.5px solid var(--line);
    font-weight: 800;
    font-size: 14px;
    color: var(--muted);

    ${({ $active }) =>
        $active &&
        css`
            border-color: var(--teal);
            border-width: 2px;
            color: var(--teal);
        `}

    ${({ $primary }) =>
        $primary &&
        css`
            background: var(--teal);
            border-color: var(--teal);
            color: #fff;
        `}
`
export { TopTabItem }
