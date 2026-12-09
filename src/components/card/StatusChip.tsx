import { STATUS } from '../../data'
import { StatusChip } from './styled-components/StatusChip'

export function StatusChipComponent({
    post,
    canChangeStatus,
    onCycleStatus,
}: {
    post: { id: number; kind: string; status?: number }
    canChangeStatus: boolean
    onCycleStatus: (id: number) => void
}) {
    if (post.kind !== 'notice') return null

    return (
        <StatusChip
            $status={post.status}
            $disabled={!canChangeStatus}
            title={
                canChangeStatus
                    ? ''
                    : 'Only the author or the admin can change this'
            }
            onClick={() => onCycleStatus(Number(post.id))}
        >
            {post.status === 2 && '✓ '}
            {STATUS[post.status ?? 0]}
        </StatusChip>
    )
}
