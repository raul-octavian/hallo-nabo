import styled from 'styled-components'

export const HeaderContainer = styled.header`
    position: sticky;
    top: env(safe-area-inset-top, 0px);
    z-index: 9;
    background: var(--bg);
    padding: 12px 0 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`
