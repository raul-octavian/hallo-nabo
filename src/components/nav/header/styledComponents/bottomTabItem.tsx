import styled, { css } from 'styled-components'

const BottomTabItem = styled.button<{
    $active: boolean
    $isNew: boolean
    onClick?: () => void
}>`
    background: none;
    display: flex;
    position: relative;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    font-size: 12px;
    font-weight: 800;
    color: var(--muted);
    padding: 6px 0;

    svg {
        width: 24px;
        height: 24px;
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
    }

    ${({ $isNew }) =>
        $isNew &&
        css`
            svg {
                width: 26px;
                height: 26px;
                padding: 15px;
                box-sizing: content-box;
                background: var(--teal);
                stroke: #fff;
                border-radius: 50%;
                margin-top: -30px;
                box-shadow: 0 4px 10px #0003;
            }
        `}

    ${({ $active }) =>
        $active &&
        css`
            color: var(--teal);
        `}
`
export { BottomTabItem }
