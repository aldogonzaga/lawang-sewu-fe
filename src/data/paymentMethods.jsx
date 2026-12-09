import { QrCode } from 'lucide-react';

export const PAYMENT_METHODS = [
  {
    id: 'Midtrans (QRIS)',
    title: 'Midtrans (QRIS)',
    fullTitle: 'Midtrans (QRIS)',
    Icon: QrCode,
    logos: (
      <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
        <span className="px-1.5 py-0.5 border border-[#18211C] rounded text-[10px] text-[#18211C] tracking-tighter leading-none">
          QRIS
        </span>
      </div>
    ),
  },
];
