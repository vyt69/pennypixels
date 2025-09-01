import { ListingCard } from '../../components/ListingCard';

const listings = [
  { title: 'Corner near (120,180)', price: '12.50', currency: 'USD', pixels: 4, location: 'Top-left' },
  { title: 'Block around (900,760)', price: '0.0012', currency: 'BTC', pixels: 8, location: 'Upper-mid' }
];

export default function MarketplacePage() {
  return (
    <div className="mx-auto max-w-6xl p-6">
      <h1 className="text-2xl font-semibold">Marketplace</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        {listings.map((l, i) => (
          // @ts-expect-error demo typing
          <ListingCard key={i} {...l} />
        ))}
      </div>
    </div>
  );
}