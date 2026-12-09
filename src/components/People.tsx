import { User } from '../types'
import { USERS } from '../data'
import { List, Person, Av, Pi, Chip, Who, WhoSmall } from './styles'

export function People({
    currentUser,
    posts,
    onSelectMessage,
}: {
    currentUser: User
    posts: readonly { authorId: string; retired?: boolean }[]
    onSelectMessage: (userId: string) => void
}) {
    return (
        <List>
            {USERS.filter(u => u.id !== currentUser.id).map(u => {
                const messageCount = posts.filter(
                    p => p.authorId === u.id && !p.retired,
                ).length
                return (
                    <Person key={u.id}>
                        <Av>{u.name[0]}</Av>
                        <Pi>
                            <b>{u.name}</b>
                            {u.role === 'admin' && <span> Admin</span>}
                            <Who on={u.role === 'admin'}>
                                <WhoSmall>
                                    {u.floor} · {messageCount} active
                                </WhoSmall>
                            </Who>
                            <small>
                                {messageCount === 1 ? 'post' : 'posts'}
                            </small>
                        </Pi>
                        <Chip onClick={() => onSelectMessage(u.id)}>
                            Message
                        </Chip>
                    </Person>
                )
            })}
        </List>
    )
}
