import { AppProvider, useApp } from './context/AppContext'
import { Login } from './components/auth/Login'
import { Navigation } from './components/layout/Navigation'
import { TabBody } from './components/layout/TabBody'

export default function App() {
    return (
        <AppProvider>
            <AppRouter />
        </AppProvider>
    )
}

function AppRouter() {
    const app = useApp()

    if (!app.user) {
        return (
            <Login
                onPick={id => {
                    app.actions.login(id)
                    app.go('board')
                }}
            />
        )
    }

    return (
        <>
            <div className="wrap">
                <Navigation
                    me={app.me}
                    unread={app.unread}
                    menu={app.menu}
                    onMenu={() => app.toggleMenu()}
                    onBell={() => app.go('msgs')}
                    onSignOut={app.signOut}
                    tab={app.tab}
                    onGo={app.go}
                />
                <TabBody />
            </div>
        </>
    )
}
