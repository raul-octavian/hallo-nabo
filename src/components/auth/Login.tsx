import { USERS } from '../../data'
import { Wrap } from './wrap'
import { Hero } from './hero'
import { Logo } from './logo'
import { H1 } from './h1'
import { P } from './p'
import { LoginUserCard } from './loginUserCard'
import { Badge } from './badge'
import { UserInfo } from './userInfo'

export interface LoginProps {
    onPick: (id: string) => void
}

export function Login({ onPick }: LoginProps) {
    return (
        <Wrap>
            <Hero>
                <Logo>Hallo Nabo</Logo>
                <H1>Hallo, neighbour.</H1>
                <P>
                    Test accounts: pick a neighbour to sign in as. There is no
                    password in the demo.
                </P>
                {USERS.map(u => (
                    <LoginUserCard key={u.id} onClick={() => onPick(u.id)}>
                        <UserInfo>
                            <span>{u.name}</span>
                            <small>{u.floor}</small>
                        </UserInfo>
                        {u.role === 'admin' && <Badge>Admin</Badge>}
                    </LoginUserCard>
                ))}
            </Hero>
        </Wrap>
    )
}
