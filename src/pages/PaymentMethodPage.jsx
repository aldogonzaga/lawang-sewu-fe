import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PAYMENT_METHODS } from '../data/paymentMethods';
import { formatRupiah } from '../utils/format';
import { BottomMegamendungOrnament } from '../components/VisitorVisuals';

export default function PaymentMethodPage({
  formattedBookingDate,
  selectedTicketOption,
  bookingForm,
  setBookingForm,
  totalPrice,
  simulatePaymentOutcome,
  setSimulatePaymentOutcome,
  isSubmittingBooking,
  onBack,
  onPay,
}) {
  return (
    <div className="relative flex-1 min-h-[700px] md:min-h-0 bg-[#FAF4E8] pt-4 md:py-10 pb-0 md:px-6 lg:px-10 flex flex-col justify-between overflow-hidden">
      <div className="relative z-10 w-full max-w-[440px] md:max-w-3xl mx-auto px-5 md:p-8 lg:p-10 md:rounded-3xl md:bg-[#FFFDF9] md:border md:border-[#E4D7BE] md:shadow-md space-y-3.5 md:space-y-6 pb-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="Kembali ke Pesan Tiket"
            className="p-1.5 md:px-2.5 md:py-1.5 rounded-xl hover:bg-[#EFE4CE] text-[#18211C] inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 md:w-4 md:h-4" />
            <span className="hidden md:inline">Kembali</span>
          </button>
          <h2
            className="text-[22px] md:text-[28px] font-bold text-[#18211C]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Metode Pembayaran
          </h2>
          <span className="w-8 md:w-16" />
        </div>

        <p className="text-center text-xs md:text-sm text-[#4B524E]">
          Pilih metode pembayaran yang Anda inginkan.
        </p>

        <div className="hidden md:grid md:grid-cols-3 gap-4 rounded-2xl bg-[#FAF4E8] border border-[#E4D7BE] p-4 text-xs">
          <div>
            <div className="text-[#5A625D]">Tanggal Kunjungan</div>
            <div className="font-bold text-sm text-[#18211C] mt-0.5">{formattedBookingDate}</div>
          </div>
          <div>
            <div className="text-[#5A625D]">Jenis & Jumlah</div>
            <div className="font-bold text-sm text-[#18211C] mt-0.5">
              {selectedTicketOption.name} × {bookingForm.qty}
            </div>
          </div>
          <div className="md:text-right">
            <div className="text-[#5A625D]">Total Pembayaran</div>
            <div className="font-extrabold text-base text-[#1B3B2B] mt-0.5">{formatRupiah(totalPrice)}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 pt-1">
          {PAYMENT_METHODS.map((method) => {
            const active = bookingForm.paymentMethod === method.id;
            const MethodIcon = method.Icon;
            return (
              <button
                key={method.id}
                type="button"
                onClick={() => setBookingForm({ ...bookingForm, paymentMethod: method.id })}
                className={`w-full rounded-2xl bg-[#FFFDF9] p-4 flex items-center justify-between text-left transition-all cursor-pointer ${
                  active
                    ? 'border-2 border-[#1B3B2B] shadow-xs'
                    : 'border border-[#DDD2BE]'
                }`}
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#18211C]">
                    <MethodIcon className="w-4 h-4 text-[#1B3B2B] shrink-0" />
                    <span className="truncate">{method.fullTitle}</span>
                  </div>
                  <div className="pl-6">{method.logos}</div>
                </div>
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center border shrink-0 ${
                    active
                      ? 'bg-[#1B3B2B] border-[#1B3B2B] text-white'
                      : 'border-[#B8B0A0]'
                  }`}
                >
                  {active && <span className="text-xs font-bold">✓</span>}
                </span>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl bg-[#FFFDF9] border border-[#E4D7BE] px-3.5 py-2.5 flex items-center justify-between text-xs">
          <span className="text-[#4B524E] font-medium">Simulasi Status Bayar:</span>
          <div className="inline-flex rounded-lg bg-[#EFE4CE] p-0.5">
            <button
              type="button"
              onClick={() => setSimulatePaymentOutcome('success')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                simulatePaymentOutcome === 'success'
                  ? 'bg-[#1B3B2B] text-[#FAF4E8]'
                  : 'text-[#4B524E]'
              }`}
            >
              Berhasil
            </button>
            <button
              type="button"
              onClick={() => setSimulatePaymentOutcome('failed')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                simulatePaymentOutcome === 'failed'
                  ? 'bg-[#1B3B2B] text-[#FAF4E8]'
                  : 'text-[#4B524E]'
              }`}
            >
              Gagal
            </button>
          </div>
        </div>

        <button
          type="button"
          disabled={isSubmittingBooking}
          onClick={onPay}
          className="w-full h-11 rounded-xl bg-[#1B3B2B] hover:bg-[#132B1F] active:scale-[0.99] text-[#FAF4E8] font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-60"
        >
          <span>{isSubmittingBooking ? 'Memproses...' : 'Bayar Sekarang'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="md:hidden pointer-events-none select-none w-full mt-auto relative z-0 leading-none">
        <BottomMegamendungOrnament className="w-full h-36 sm:h-40 block align-bottom" />
      </div>
    </div>
  );
}
