import styled from '@emotion/styled'

export const PriceBadge = styled('span')`
    position: absolute;
    top: -14px;
    right: -8px;
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: var(--brick);
    color: #fff;
    display: grid;
    place-items: center;
    text-align: center;
    font: 800 14px/1.05 Nunito;
    transform: rotate(10deg);
    box-shadow: 0 3px 8px var(--shadow-md);
`
