import { useState } from 'react'
import { GhostButton } from './styled-components/GhostButton'
import { DestructiveButton } from './styled-components/DestructiveButton'
import {
    DialogBackdrop,
    DialogPanel,
    DialogTitle,
    DialogBody,
    DialogActions,
} from './styled-components/Dialog'

export function OwnerActionsComponent({
    isRetired,
    onEdit,
    onSetRetired,
}: {
    isRetired: boolean
    onEdit: () => void
    onSetRetired: (retired: boolean) => void
}) {
    const [confirming, setConfirming] = useState(false)

    if (isRetired) {
        return (
            <GhostButton onClick={() => onSetRetired(false)}>
                Bring back
            </GhostButton>
        )
    }

    return (
        <>
            <GhostButton onClick={onEdit}>Edit</GhostButton>
            <DestructiveButton onClick={() => setConfirming(true)}>
                Retire
            </DestructiveButton>

            {confirming && (
                <DialogBackdrop onClick={() => setConfirming(false)}>
                    <DialogPanel onClick={e => e.stopPropagation()}>
                        <DialogTitle>Retire this post?</DialogTitle>
                        <DialogBody>
                            This will hide the post from the board. You can
                            bring it back at any time.
                        </DialogBody>
                        <DialogActions>
                            <GhostButton onClick={() => setConfirming(false)}>
                                Cancel
                            </GhostButton>
                            <DestructiveButton
                                onClick={() => {
                                    setConfirming(false)
                                    onSetRetired(true)
                                }}
                            >
                                Retire
                            </DestructiveButton>
                        </DialogActions>
                    </DialogPanel>
                </DialogBackdrop>
            )}
        </>
    )
}
