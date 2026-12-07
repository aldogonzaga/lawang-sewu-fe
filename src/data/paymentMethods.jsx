import { QrCode, Landmark, Wallet, CreditCard } from 'lucide-react';

export const PAYMENT_METHODS = [
  {
    id: 'Midtrans (VA, E-Wallet, Qris)',
    title: 'Midtrans',
    fullTitle: 'Midtrans (VA, E-Wallet, Qris)',
    Icon: QrCode,
    logos: (
      <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
        <span className="px-1.5 py-0.5 border border-[#18211C] rounded text-[10px] text-[#18211C] tracking-tighter leading-none">
          QRIS
        </span>
        <span className="text-[#118EEA]">DANA</span>
        <span className="text-[#4C2A86]">OVO</span>
      </div>
    ),
  },
  {
    id: 'Transfer Bank',
    title: 'Transfer Bank',
    fullTitle: 'Transfer Bank',
    Icon: Landmark,
    logos: (
      <div className="flex flex-wrap items-center gap-2.5 text-xs font-extrabold">
        <span className="text-[#005CA8] tracking-tight">BCA</span>
        <span className="text-[#E05A2B]">BNI</span>
        <span className="text-[#003D79]">mandiri</span>
      </div>
    ),
  },
  {
    id: 'E-Wallet',
    title: 'E-Wallet',
    fullTitle: 'E-Wallet',
    Icon: Wallet,
    logos: (
      <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
        <span className="text-[#EE4D2D]">ShopeePay</span>
        <span className="text-[#118EEA]">DANA</span>
        <span className="text-[#4C2A86]">OVO</span>
      </div>
    ),
  },
  {
    id: 'Kartu Kredit / Debit',
    title: 'Kartu Kredit / Debit',
    fullTitle: 'Kartu Kredit / Debit',
    Icon: CreditCard,
    logos: (
      <div className="flex items-center gap-2">
        <span className="text-xs font-black italic text-[#1A1F71]">VISA</span>
        <span className="inline-flex items-center">
          <span className="w-4 h-4 rounded-full bg-[#EB001B] inline-block" />
          <span className="w-4 h-4 rounded-full bg-[#F79E1B] -ml-1.5 inline-block opacity-90" />
        </span>
      </div>
    ),
  },
];
