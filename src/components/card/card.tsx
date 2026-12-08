import { useState } from 'react'
import { ago, who } from '../../data'
import { type User, type Post, type Actions } from '../../types'
import {
    CardArticle,
    Tape,
    Stamp,
    PostTitle,
    PostBody,
    PostMeta,
    ActionRow,
    Acts,
    RepliesList,
    ReplyInputRow,
    ReplyInput,
    PinButton,
    GhostButton,
} from './styled-components'
import { PriceBadgeComponent } from './PriceBadge'
import { StatusChipComponent } from './StatusChip'
import { InterestButtonComponent } from './InterestButton'
import { ReplyItemComponent } from './ReplyItem'
import { OwnerActionsComponent } from './OwnerActions'

type CardProps = {
    post: Post
    currentUser: User
    isOpen: boolean
    onToggleOpen: (id: number) => void
    actions: Actions
    onEditPost: (post: Post) => void
    onMessageUser: (userId: string) => void
}

export function Card({
    post,
    currentUser,
    isOpen,
    onToggleOpen,
    actions,
    onEditPost,
    onMessageUser,
}: CardProps) {
    const [replyText, setReplyText] = useState('')
    const author = who(post.authorId)
    const isOwnPost = post.authorId === currentUser.id
    const isAnnouncement = post.kind === 'ann'
    const isSwap = post.kind === 'swap'
    const interestedUsers = post.interestedUsers || []
    const replies = post.replies || []
    const canChangeStatus = isOwnPost || currentUser.role === 'admin'

    const handleSendReply = () => {
        if (!replyText.trim()) {
            return
        }
        actions.addReply(post.id, replyText.trim())
        setReplyText('')
    }

    return (
        <CardArticle $announcement={isAnnouncement} $retired={post.retired}>
            <Tape $announcement={isAnnouncement} />
            {isSwap && <PriceBadgeComponent price={post.price} />}
            <Stamp>
                {post.retired && 'Retired · '}
                {isAnnouncement && 'Announcement · '}
                {ago(post.timestamp)}
                {post.edited && ' · edited'}
            </Stamp>
            <PostTitle $announcement={isAnnouncement}>{post.title}</PostTitle>
            <PostBody>{post.body}</PostBody>
            <PostMeta>
                {isOwnPost ? 'You' : author.name} · {author.floor}
                {isSwap &&
                    interestedUsers.length > 0 &&
                    ` · ${interestedUsers.length} interested`}
            </PostMeta>
            <ActionRow>
                {post.kind === 'notice' && (
                    <StatusChipComponent
                        post={post}
                        canChangeStatus={canChangeStatus}
                        onCycleStatus={actions.cycleStatus}
                    />
                )}
                {isSwap && !isOwnPost && !post.retired && (
                    <InterestButtonComponent
                        isInterested={interestedUsers.includes(currentUser.id)}
                        onToggle={() => actions.toggleWant(post.id)}
                    />
                )}
                <GhostButton onClick={() => onToggleOpen(post.id)}>
                    {replies.length}{' '}
                    {replies.length === 1 ? 'reply' : 'replies'}
                </GhostButton>
                {!isOwnPost && (
                    <GhostButton onClick={() => onMessageUser(post.authorId)}>
                        Message
                    </GhostButton>
                )}
            </ActionRow>

            {isOpen && (
                <>
                    <RepliesList>
                        {replies.map((r, i) => (
                            <ReplyItemComponent key={i} reply={r} index={i} />
                        ))}
                    </RepliesList>
                    <ReplyInputRow>
                        <ReplyInput
                            value={replyText}
                            maxLength={120}
                            placeholder="Write a quick reply"
                            onChange={e => setReplyText(e.target.value)}
                            onKeyDown={e =>
                                e.key === 'Enter' && handleSendReply()
                            }
                        />
                        <PinButton onClick={handleSendReply}>Pin it</PinButton>
                    </ReplyInputRow>
                </>
            )}

            {isOwnPost && (
                <Acts>
                    <OwnerActionsComponent
                        isRetired={!!post.retired}
                        onEdit={() => onEditPost(post)}
                        onSetRetired={retired =>
                            actions.setRetired(post.id, retired)
                        }
                    />
                </Acts>
            )}
        </CardArticle>
    )
}
