import { PriceBadge } from './styled-components/PriceBadge'

export function PriceBadgeComponent({ price }: { price?: number }) {
    return (
        <PriceBadge>
            {price ? (
                <>
                    {price}
                    <br />
                    kr
                </>
            ) : (
                'Free'
            )}
        </PriceBadge>
    )
}
