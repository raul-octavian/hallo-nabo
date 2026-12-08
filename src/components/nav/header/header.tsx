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
    me: { name: string; floor: string; role: string }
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
    const isAdmin = me.role === 'admin'

    return (
        <HeaderContainer>
            <Logo>Hallo Nabo</Logo>

            <ActionButtonHeaderContainer>
                <BellButton onClick={onBell} aria-label="Messages">
                    <BellIcon />
                    <Badge unreadMessages={unread} />
                </BellButton>
                <MeButton onClick={onMenu} className="me">
                    <Avatar>{me.name[0]}</Avatar>
                    <span>{me.name}</span>
                </MeButton>
            </ActionButtonHeaderContainer>

            {menu && (
                <Menu>
                    <Hint>
                        Signed in as {me.name} · {me.floor}, role:{' '}
                        {isAdmin ? 'Admin' : 'Resident'}
                    </Hint>
                    <WhoButton onClick={onSignOut}>Sign out</WhoButton>
                </Menu>
            )}
        </HeaderContainer>
    )
}
