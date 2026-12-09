import { User, Post, Message, DAY, STATUS, FILTERS } from './types'

export { STATUS, FILTERS }

export const USERS: User[] = [
    { id: 'anna', name: 'Anna', floor: '3rd floor', role: 'resident' },
    { id: 'mikkel', name: 'Mikkel', floor: '1st floor', role: 'resident' },
    { id: 'sofie', name: 'Sofie', floor: 'Ground floor', role: 'admin' },
]

export const who = (id: string): User =>
    USERS.find(u => u.id === id) || USERS[0]

export const ago = (t: number): string => {
    const d = (Date.now() - t) / DAY
    return d < 1 ? 'Today' : d < 2 ? 'Yesterday' : `${Math.floor(d)} days ago`
}

export const fmtTime = (t: number): string =>
    Date.now() - t < DAY
        ? new Date(t).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
          })
        : ago(t)

export const thread = (msgs: Message[], a: string, b: string): Message[] =>
    msgs
        .filter(
            m =>
                (m.senderId === a && m.recipientId === b) ||
                (m.senderId === b && m.recipientId === a),
        )
        .sort((x, y) => x.timestamp - y.timestamp)

export const seedPosts = (): Post[] => [
    {
        id: 1,
        kind: 'ann',
        authorId: 'sofie',
        title: 'Roof terrace opens Saturday',
        body: 'Grills are allowed until 22:00. Please take your rubbish down with you.',
        timestamp: Date.now() - DAY,
        replies: [],
    },
    {
        id: 2,
        kind: 'notice',
        authorId: 'anna',
        title: 'Lift broken again, 3rd floor',
        body: 'It stopped between 2 and 3 this morning. Has anyone called the service line?',
        timestamp: Date.now() - 2 * DAY,
        status: 0,
        replies: [
            { authorId: 'mikkel', text: 'Same here, I called at 9.' },
            { authorId: 'sofie', text: 'Technician booked for Friday.' },
        ],
    },
    {
        id: 3,
        kind: 'notice',
        authorId: 'mikkel',
        title: 'Anyone got a bike pump?',
        body: 'Tyre is flat and the shop is closed. Back in 5 minutes, promise.',
        timestamp: Date.now() - 4 * DAY,
        status: 2,
        replies: [{ authorId: 'anna', text: 'Knock on 3B!' }],
    },
    {
        id: 4,
        kind: 'swap',
        authorId: 'mikkel',
        title: 'Kids’ scooter, barely used',
        body: 'Grey, folds flat. Pick up from the 1st floor.',
        price: 150,
        timestamp: Date.now() - 3 * DAY,
        interestedUsers: ['anna'],
        replies: [],
    },
    {
        id: 5,
        kind: 'swap',
        authorId: 'anna',
        title: 'Moving boxes, 12 of them',
        body: 'Free to a good home. Stacked by the bike room.',
        price: 0,
        timestamp: Date.now() - DAY / 2,
        interestedUsers: [],
        replies: [],
    },
    {
        id: 6,
        kind: 'swap',
        authorId: 'sofie',
        title: 'Bookshelf, white, 180 cm',
        body: 'A few scratches on one side.',
        price: 200,
        timestamp: Date.now() - 6 * DAY,
        interestedUsers: [],
        replies: [],
    },
]

export const seedMsgs = (): Message[] => [
    {
        id: 101,
        senderId: 'mikkel',
        recipientId: 'anna',
        text: 'Hi Anna, are the moving boxes still free? I can pick them up tonight.',
        timestamp: Date.now() - 36e5,
        isRead: false,
    },
]
