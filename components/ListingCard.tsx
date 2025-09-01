type Props = {
  title: string;
  price: string;
  currency: 'USD' | 'BTC';
  pixels: number;
  location: string;
};

export function ListingCard({ title, price, currency, pixels, location }: Props) {
  return (
    <div className="border rounded-xl2 p-4 bg-white shadow-soft">
      <div className="flex items-center justify-between">
        <h3 className="font-medium">{title}</h3>
        <span className="text-sm px-2 py-0.5 rounded-full bg-neutral-100 border">{pixels} px</span>
      </div>
      <div className="text-sm text-neutral-600 mt-1">Near: {location}</div>
      <div className="mt-3 font-semibold text-lg">{price} {currency}</div>
      <button className="mt-4 w-full py-2 rounded-xl2 bg-brand text-white font-medium hover:bg-brand-dark">Buy (Demo)</button>
    </div>
  );
}