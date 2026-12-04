import { BellIcon } from '../icons/bell-icon'
import { Badge } from '../badge'
import {
    HeaderContainer,
    Logo,
    BellButton,
    MeButton,
    Avatar,
    Menu,
    Hint,
    WhoButton,
    ActionButtonHeaderContainer,
} from './styledComponents'

type HeaderProps = {
    me: { n: string; f: string; r: string }
    unread: number
    menu: boolean
    onMenu: () => void
    onBell: () => void
    onSignOut: () => void
}

export const Header = ({
    me,
    unread,
    menu,
    onMenu,
    onBell,
    onSignOut,
}: HeaderProps) => {
    const isAdmin = me.r === 'admin'

    return (
        <HeaderContainer>
            <Logo>Hallo Nabo</Logo>

            <ActionButtonHeaderContainer>
                <BellButton onClick={onBell} aria-label="Messages">
                    <BellIcon />
                    <Badge unreadMessages={unread} />
                </BellButton>
                <MeButton onClick={onMenu} className="me">
                    <Avatar>{me.n[0]}</Avatar>
                    <span>{me.n}</span>
                </MeButton>
            </ActionButtonHeaderContainer>

            {menu && (
                <Menu>
                    <Hint>
                        Signed in as {me.n} · {me.f}, role:{' '}
                        {isAdmin ? 'Admin' : 'Resident'}
                    </Hint>
                    <WhoButton onClick={onSignOut}>Sign out</WhoButton>
                </Menu>
            )}
        </HeaderContainer>
    )
}
