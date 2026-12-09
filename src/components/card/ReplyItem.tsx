import { who } from '../../data'
import { ReplyItem } from './styled-components/ReplyItem'
import { ReplyItemAuthor } from './styled-components/ReplyItemAuthor'

export function ReplyItemComponent({
    reply,
    index,
}: {
    reply: { authorId: string; text: string }
    index: number
}) {
    const isEven = index % 2 === 1
    const author = who(reply.authorId)

    return (
        <ReplyItem $even={isEven} key={index}>
            {reply.text}
            <ReplyItemAuthor>{author.name}</ReplyItemAuthor>
        </ReplyItem>
    )
}
