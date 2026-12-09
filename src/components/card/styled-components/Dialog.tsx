import styled from '@emotion/styled'

export const DialogBackdrop = styled('div')`
    position: fixed;
    inset: 0;
    z-index: 50;
    background: rgba(0, 0, 0, 0.45);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
`

export const DialogPanel = styled('div')`
    background: var(--card);
    color: var(--ink);
    border-radius: 12px;
    padding: 24px;
    min-width: 320px;
    max-width: 420px;
    box-shadow: 0 8px 24px var(--shadow-md);
`

export const DialogTitle = styled('h3')`
    font:
        600 18px/1.2 Nunito,
        sans-serif;
    margin: 0 0 8px;
`

export const DialogBody = styled('p')`
    font:
        400 15px/1.5 Nunito,
        sans-serif;
    color: var(--muted);
    margin: 0 0 20px;
`

export const DialogActions = styled('div')`
    display: flex;
    justify-content: flex-end;
    gap: 10px;
`
