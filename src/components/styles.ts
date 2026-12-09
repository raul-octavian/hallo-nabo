import styled from 'styled-components'

const bg = 'var(--bg)'
const card = 'var(--card)'
const ink = 'var(--ink)'
const muted = 'var(--muted)'
const line = 'var(--line)'
const teal = 'var(--teal)'
const butter = 'var(--butter)'
const brick = 'var(--brick)'

export interface TabProps {
    active?: boolean
}

export interface AvProps {
    big?: boolean
}

export interface ChipProps {
    s2?: boolean
}

export interface BProps {
    me?: boolean
}

export interface WhoProps {
    on?: boolean
}

export const Form = styled.div`
    display: grid;
    gap: 12px;
    background: ${card};
    padding: 18px;
    border-radius: 14px;
    border: 1.5px solid ${line};
`

export const Seg = styled.div`
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
`

export const Tab = styled.button<TabProps>`
    flex: none;
    white-space: nowrap;
    padding: 9px 15px;
    border-radius: 99px;
    background: ${card};
    border: 1.5px solid ${line};
    font-weight: 800;
    font-size: 14px;
    ${({ active }) =>
        active &&
        `
        background: ${teal};
        border-color: ${teal};
        color: #fff;
    `}
`

export const Go = styled.button`
    background: ${teal};
    color: #fff;
    padding: 14px;
    border-radius: 99px;
    font-weight: 800;
`

export const Cancel = styled.button`
    background: none;
    color: ${muted};
    padding: 8px;
    text-decoration: underline;
`

export interface ListProps {}

export const List = styled.div<ListProps>`
    display: grid;
    gap: 10px;
`

export interface PersonProps {}

export const Person = styled.div<PersonProps>`
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    text-align: left;
    background: ${card};
    border: 1.5px solid ${line};
    border-radius: 14px;
    padding: 12px 14px;
`

export interface AvProps {
    big?: boolean
}

export const Av = styled.div<AvProps>`
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: ${teal};
    color: #fff;
    display: grid;
    place-items: center;
    font-size: 14px;
    ${({ big }) =>
        big &&
        `
        width: 44px;
        height: 44px;
        font-size: 18px;
    `}
`

export const Pi = styled.div`
    flex: 1;
    min-width: 0;
`

export const Badge = styled.span`
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    background: ${butter};
    color: #2a2a2a;
    border-radius: 99px;
    padding: 4px 8px;
`

export interface ChipProps {
    s2?: boolean
}

export const Chip = styled.button<ChipProps>`
    padding: 8px 13px;
    border-radius: 99px;
    font-weight: 800;
    font-size: 13px;
    background: ${butter};
    color: #2a2a2a;
    border: 1.5px solid transparent;
    ${({ s2 }) =>
        s2 &&
        `
        background: ${teal};
        color: #fff;
    `}
`

export const Fl = styled.small`
    font:
        600 14px Nunito,
        sans-serif;
    color: ${muted};
`

export interface MsgsProps {}

export const Msgs = styled.div<MsgsProps>`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 14px;
`

export interface BProps {
    me?: boolean
}

export const B = styled.div<BProps>`
    max-width: 80%;
    padding: 10px 14px;
    border-radius: 16px 16px 16px 4px;
    background: ${butter};
    color: #2a2a2a;
    align-self: flex-start;
    overflow-wrap: anywhere;
    ${({ me }) =>
        me &&
        `
        align-self: flex-end;
        background: ${teal};
        color: #fff;
        border-radius: 16px 16px 4px 16px;
    `}
`

export interface RiProps {}

export const Ri = styled.div<RiProps>`
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
`

export interface EmptyProps {}

export const Empty = styled.div<EmptyProps>`
    color: ${muted};
    padding: 30px 0;
    text-align: center;
`

export const Bd = styled.span`
    display: inline-block;
    margin-left: 6px;
    min-width: 18px;
    height: 18px;
    border-radius: 9px;
    background: ${brick};
    color: #fff;
    font:
        800 11px/18px Nunito,
        sans-serif;
    text-align: center;
    padding: 0 5px;
    vertical-align: 1px;
`

export interface WhoProps {
    on?: boolean
}

export const Who = styled.div<WhoProps>`
    display: flex;
    width: 100%;
    justify-content: space-between;
    align-items: center;
    padding: 10px 12px;
    border-radius: 10px;
    background: none;
    text-align: left;
    ${({ on }) =>
        on &&
        `
        background: ${bg};
    `}
`

export interface WhoSmallProps {}

export const WhoSmall = styled.small<WhoSmallProps>`
    display: block;
    color: ${muted};
    font-weight: 600;
    font-size: 12px;
`

export interface RowProps {}

export const Row = styled.div<RowProps>`
    display: flex;
    gap: 8px;
    align-items: center;
    flex-wrap: wrap;
`

export interface GhostProps {
    on?: boolean
}

export const Ghost = styled.button<GhostProps>`
    padding: 8px 12px;
    border-radius: 99px;
    background: transparent;
    border: 1.5px solid currentColor;
    font-weight: 800;
    font-size: 13px;
    opacity: 0.85;
    ${({ on }) =>
        on &&
        `
        background: ${teal};
        border-color: ${teal};
        color: #fff;
        opacity: 1;
    `}
`

export interface ActsProps {
    ann?: boolean
}

export const Acts = styled.div<ActsProps>`
    display: flex;
    gap: 6px;
    margin-top: 12px;
    padding-top: 10px;
    border-top: 1px dashed ${line};
    ${({ ann }) =>
        ann &&
        `
        border-color: #0003;
    `}
`

export interface AnnActsGhostProps {}

export const AnnActsGhost = styled(Ghost)<AnnActsGhostProps>`
    font-size: 12px;
    padding: 6px 11px;
`

export interface PriceProps {}

export const Price = styled.div<PriceProps>`
    position: absolute;
    top: -14px;
    right: -8px;
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: ${brick};
    color: #fff;
    display: grid;
    place-items: center;
    text-align: center;
    font: 800 14px/1.05 Nunito;
    transform: rotate(10deg);
    box-shadow: 0 3px 8px #0003;
`

export interface ReplyProps {
    even?: boolean
}

export const Reply = styled.div<ReplyProps>`
    background: ${butter};
    color: #2a2a2a;
    padding: 8px 10px;
    border-radius: 4px;
    font:
        600 20px/1.1 Caveat,
        cursive;
    transform: rotate(-0.8deg);
    ${({ even }) =>
        even &&
        `
        transform: rotate(0.8deg);
        background: #cfe6e2;
    `}
`

export interface ReplySmallProps {}

export const ReplySmall = styled.small<ReplySmallProps>`
    display: block;
    font: 600 12px Nunito;
    opacity: 0.7;
`

export interface BannerProps {}

export const Banner = styled.div<BannerProps>`
    display: block;
    width: 100%;
    text-align: left;
    background: ${butter};
    color: #2a2a2a;
    border-radius: 12px;
    padding: 12px 14px;
    margin: 0 0 14px;
    font-weight: 800;
    transform: rotate(-0.6deg);
    box-shadow: 0 4px 10px #0002;
`

export interface H2Props {}

export const H2 = styled.h2<H2Props>`
    font:
        800 24px/1.1 Nunito,
        sans-serif;
    margin: 6px 0 14px;
`

export interface H3Props {}

export const H3 = styled.h3<H3Props>`
    font:
        600 26px/1.1 Caveat,
        cursive;
    margin: 6px 0;
`

export interface MetaProps {}

export const Meta = styled.small<MetaProps>`
    font-size: 13px;
    opacity: 0.75;
    margin-bottom: 10px;
`

export interface StampProps {}

export const Stamp = styled.span<StampProps>`
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    opacity: 0.65;
`

export interface NoteProps {}

export const Note = styled.div<NoteProps>`
    position: relative;
    background: ${card};
    color: ${ink};
    border-radius: 6px;
    padding: 26px 18px 14px;
    box-shadow: 0 6px 16px #0002;
    transform: rotate(-1.5deg);
`

export interface NoteH3Props {}

export const NoteH3 = styled.h3<NoteH3Props>``

export interface TapeProps {
    ann?: boolean
}

export const Tape = styled.div<TapeProps>`
    position: absolute;
    top: -10px;
    left: 50%;
    width: 70px;
    height: 20px;
    background: #f4d58dcc;
    transform: translateX(-50%) rotate(-3deg);
    ${({ ann }) =>
        ann &&
        `
        background: #ffffff99;
    `}
`

export interface GridProps {}

export const Grid = styled.div<GridProps>`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 26px 16px;
    padding-top: 8px;
`

export interface WrapProps {
    small?: boolean
}

export const Wrap = styled.div<WrapProps>`
    max-width: 720px;
    margin: 0 auto;
    padding: 0 16px 130px;
    ${({ small }) =>
        small &&
        `
        padding-bottom: 60px;
    `}
`

export interface EmptyH2Props {}

export const EmptyH2 = styled.div<EmptyH2Props>`
    color: ${muted};
    font-size: 12px;
    color: var(--muted);
    margin-top: 34px;
    text-align: center;
`
