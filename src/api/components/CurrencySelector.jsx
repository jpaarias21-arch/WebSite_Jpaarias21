import { useCurrency } from '@/lib/CurrencyContext';

export default function CurrencySelector() {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="inline-flex items-center bg-[#FBFAF8]/10 rounded-full p-0.5 text-xs">
      {['USD', 'CRC'].map((c) => (
        <button
          key={c}
          onClick={() => setCurrency(c)}
          className={`px-2.5 py-1 rounded-full transition-colors ${
            currency === c ? 'bg-[#7BAFA8] text-[#0F1F1A] font-medium' : 'text-[#FBFAF8]/60 hover:text-[#FBFAF8]'
          }`}
        >
          {c === 'USD' ? '$' : '₡'}
        </button>
      ))}
    </div>
  );
}