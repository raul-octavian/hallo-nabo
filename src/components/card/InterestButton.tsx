import { GhostButton } from './styled-components/GhostButton'

export function InterestButtonComponent({
    isInterested,
    onToggle,
}: {
    isInterested: boolean
    onToggle: () => void
}) {
    return (
        <GhostButton $on={isInterested} onClick={onToggle}>
            {isInterested ? '✓ Asked' : 'I’m interested'}
        </GhostButton>
    )
}
