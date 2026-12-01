import styled from 'styled-components'

export const BellButton = styled.button`
    position: relative;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--card);
    border: 1.5px solid var(--line);
    display: grid;
    place-items: center;

    svg {
        width: 20px;
        height: 20px;
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
    }
`
