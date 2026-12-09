import {
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronUp,
  Crown,
  GraduationCap,
  Info,
  Minus,
  Plus,
  Ticket,
  User,
  Wallet,
} from 'lucide-react';
import { PAYMENT_METHODS } from '../data/paymentMethods';
import { formatRupiah } from '../utils/format';

export default function BookingPage({
  announcements,
  bookingForm,
  setBookingForm,
  ticketOptions,
  totalPrice,
  showDescriptionAccordion,
  setShowDescriptionAccordion,
  onOpenPaymentScreen,
  onSubmitToPayment,
}) {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-10 pt-4 md:pt-8 lg:pt-10 pb-6 md:pb-12 space-y-4 md:space-y-6 lg:space-y-8">
      <h1
        className="hidden md:block text-[30px] lg:text-[36px] font-bold text-[#18211C]"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        Pesan Tiket
      </h1>

      {announcements.length > 0 && (
        <div className="space-y-2">
          {announcements.map((info) => (
            <div
              key={`pesan-info-${info.id}`}
              className="rounded-xl bg-[#F5ECCF] border border-[#E6D5A7] px-3.5 py-2.5 md:p-4 flex items-start gap-2.5 text-[11px] md:text-[13px] text-[#4C422B]"
            >
              <Info className="w-4 h-4 text-[#8B6F28] shrink-0 mt-0.5" />
              <div className="flex-1 leading-relaxed">
                <span className="font-bold text-[#18211C]">{info.title}: </span>
                {info.body}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-7 lg:gap-12 items-start">
        <form
          onSubmit={onSubmitToPayment}
          className="md:col-span-7 space-y-4 md:space-y-5 lg:space-y-6 md:bg-[#FFFDF9] md:border md:border-[#E4D7BE] md:rounded-3xl md:p-6 lg:p-8 md:shadow-2xs"
        >
          <div className="space-y-1.5">
            <label className="flex items-center gap-2 text-xs md:text-sm font-bold text-[#18211C]">
              <Calendar className="w-4 h-4 text-[#18211C]" />
              <span>Pilih Tanggal Kunjungan</span>
            </label>
            <div className="relative">
              <input
                type="date"
                value={bookingForm.date}
                onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                className="w-full h-11 md:h-12 px-3.5 rounded-xl bg-[#FFFDF9] md:bg-white border border-[#D8CEBC] text-xs sm:text-sm font-medium text-[#18211C] focus:outline-none focus:border-[#1B3B2B]"
              />
            </div>
          </div>

          <div className="space-y-1.5 md:hidden">
            <label className="flex items-center gap-2 text-xs lg:text-sm font-bold text-[#18211C]">
              <Wallet className="w-4 h-4 text-[#18211C]" />
              <span>Pilih Metode Pembayaran</span>
            </label>
            <button
              type="button"
              onClick={onOpenPaymentScreen}
              className="w-full rounded-xl bg-[#FFFDF9] hover:bg-[#FCF9F2] border border-[#C8C0AE] px-2.5 py-2 flex items-center justify-between gap-2 text-left transition-all cursor-pointer"
            >
              <div className="grid grid-cols-4 items-center flex-1 min-w-0 divide-x divide-[#E3DAC8] pr-1.5">
                <div className="pr-1.5 min-w-0">
                  <div className="text-[9.5px] font-bold text-[#18211C] leading-tight truncate">
                    E-Wallet
                  </div>
                  <div className="mt-1 flex items-center gap-x-1 text-[7.5px] font-extrabold leading-none truncate">
                    <span className="text-[#EE4D2D]">ShopeePay</span>
                    <span className="text-[#118EEA]">DANA</span>
                  </div>
                </div>

                <div className="px-1.5 min-w-0">
                  <div className="text-[8.5px] font-bold text-[#18211C] leading-tight truncate">
                    Kartu Kredit / Debit
                  </div>
                  <div className="mt-1 flex items-center gap-1 leading-none">
                    <span className="text-[8.5px] font-black italic text-[#1A1F71] tracking-tighter">
                      VISA
                    </span>
                    <span className="inline-flex items-center shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#EB001B] inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#F79E1B] -ml-1 inline-block opacity-90" />
                    </span>
                  </div>
                </div>

                <div className="px-1.5 min-w-0">
                  <div className="text-[9px] font-bold text-[#18211C] leading-tight truncate">
                    Transfer Bank
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-1 gap-y-0.5 text-[7px] font-extrabold leading-none">
                    <span className="text-[#005CA8]">BCA</span>
                    <span className="text-[#003D79]">mandiri</span>
                    <span className="text-[#E05A2B]">BNI</span>
                  </div>
                </div>

                <div className="pl-1.5 min-w-0">
                  <div className="text-[9.5px] font-bold text-[#18211C] leading-tight truncate">
                    Qris
                  </div>
                  <div className="mt-1 inline-flex items-center px-1 py-0.5 border border-[#18211C] rounded-[2px] text-[7px] font-black tracking-tighter text-[#18211C] leading-none">
                    QRIS
                  </div>
                </div>
              </div>

              <span className="px-4 py-1.5 rounded-lg border border-[#A8A08E] bg-white text-[11px] font-bold text-[#18211C] tracking-wide shrink-0">
                PILIH
              </span>
            </button>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs md:text-sm font-bold text-[#18211C]">
              <Ticket className="w-4 h-4 text-[#18211C]" />
              <span>Jenis Tiket</span>
            </label>

            <div className="space-y-2.5">
              {ticketOptions.map((option) => {
                const isSelected = bookingForm.ticketType === option.id;
                const isVip = option.id === 'vip';
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setBookingForm({ ...bookingForm, ticketType: option.id })}
                    className={`w-full rounded-xl p-3 md:px-4 md:py-3.5 lg:px-5 lg:py-4 flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-2 border-[#18211C] shadow-2xs'
                        : 'border border-[#DDD2BE]'
                    } ${isVip ? 'bg-[#F5E9C8]' : 'bg-[#FFFDF9]'}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                          isSelected
                            ? 'bg-[#1B3B2B] border-[#1B3B2B] text-white'
                            : 'border-[#B8B0A0] bg-white'
                        }`}
                      >
                        {isSelected && <span className="text-[11px] font-bold">✓</span>}
                      </span>
                      <div>
                        <div className="text-xs sm:text-sm font-bold text-[#18211C] flex items-center gap-1.5">
                          {option.id === 'vip' && (
                            <Crown className="w-3.5 h-3.5 text-[#B78920]" />
                          )}
                          {option.id === 'pelajar' && (
                            <GraduationCap className="w-4 h-4 text-[#18211C]" />
                          )}
                          <span>{option.name}</span>
                        </div>
                        <div className="text-[11px] md:text-xs text-[#4B524E]">{option.subtitle}</div>
                      </div>
                    </div>
                    <div className="text-xs sm:text-sm font-extrabold text-[#18211C] shrink-0">
                      {formatRupiah(option.price)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="flex items-center gap-2 text-xs md:text-sm font-bold text-[#18211C]">
              <User className="w-4 h-4 text-[#18211C]" />
              <span>Jumlah Pengunjung</span>
            </label>
            <div className="inline-flex items-center gap-3 rounded-full bg-[#FFFDF9] border border-[#D8CEBC] px-2.5 py-1.5">
              <button
                type="button"
                onClick={() =>
                  setBookingForm((prev) => ({ ...prev, qty: Math.max(1, prev.qty - 1) }))
                }
                aria-label="Kurangi jumlah pengunjung"
                className="w-8 h-8 rounded-full hover:bg-[#EFE4CE] flex items-center justify-center text-[#18211C] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-sm font-bold text-[#18211C] min-w-[24px] text-center">
                {bookingForm.qty}
              </span>
              <button
                type="button"
                onClick={() =>
                  setBookingForm((prev) => ({ ...prev, qty: Math.min(20, prev.qty + 1) }))
                }
                aria-label="Tambah jumlah pengunjung"
                className="w-8 h-8 rounded-full hover:bg-[#EFE4CE] flex items-center justify-center text-[#18211C] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="hidden md:block space-y-2.5 pt-1">
            <label className="flex items-center gap-2 text-xs md:text-sm font-bold text-[#18211C]">
              <Wallet className="w-4 h-4 text-[#18211C]" />
              <span>Pilih Metode Pembayaran</span>
            </label>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
              {PAYMENT_METHODS.map((method) => {
                const active = bookingForm.paymentMethod === method.id;
                const MethodIcon = method.Icon;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setBookingForm({ ...bookingForm, paymentMethod: method.id })}
                    className={`w-full rounded-xl bg-[#FFFDF9] px-4 py-3 flex items-center justify-between gap-2 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-2 border-[#1B3B2B] shadow-2xs'
                        : 'border border-[#DDD2BE]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-[#FAF4E8] border border-[#E4D7BE] flex items-center justify-center text-[#1B3B2B] shrink-0">
                        <MethodIcon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <div className="text-xs md:text-sm font-bold text-[#18211C] truncate">
                          {method.title}
                        </div>
                        {method.logos}
                      </div>
                    </div>
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                        active
                          ? 'bg-[#1B3B2B] border-[#1B3B2B] text-white'
                          : 'border-[#B8B0A0]'
                      }`}
                    >
                      {active && <span className="text-[10px] font-bold">✓</span>}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-[#F4E6C4] border border-[#E3CFA0] px-5 py-4 flex items-center justify-between">
              <span className="text-xs md:text-sm text-[#4B524E]">
                Total ({bookingForm.qty} tiket)
              </span>
              <span className="text-lg md:text-xl font-extrabold text-[#18211C]">
                {formatRupiah(totalPrice)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-11 md:h-12 rounded-xl bg-[#1B3B2B] hover:bg-[#132B1F] active:scale-[0.99] text-[#FAF4E8] font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <span>Lanjut ke Pembayaran</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="md:col-span-5 space-y-2.5 md:space-y-4 pt-2 md:pt-0 md:sticky md:top-24">
          <button
            type="button"
            onClick={() => setShowDescriptionAccordion((prev) => !prev)}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#FFFDF9] border border-[#D8CEBC] text-xs font-extrabold tracking-wide text-[#18211C] cursor-pointer"
          >
            <span>DESKRIPSI</span>
            {showDescriptionAccordion ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronUp className="w-4 h-4" />
            )}
          </button>

          {showDescriptionAccordion && (
            <div className="space-y-3 md:space-y-4">
              {ticketOptions.map((item) => (
                <div
                  key={`desc-${item.id}`}
                  className="rounded-xl md:rounded-2xl bg-[#F4E6C4] border border-[#E3CFA0] p-4 md:p-5 space-y-1.5 md:space-y-2 text-[11.5px] md:text-[13px] text-[#2F2B21] leading-relaxed"
                >
                  <div className="font-bold text-xs sm:text-sm text-[#18211C]">
                    {item.name} ({formatRupiah(item.price)})
                  </div>
                  <div>
                    <span className="font-semibold">Versi singkat:</span> {item.shortDesc}
                  </div>
                  <div>
                    <span className="font-semibold">Versi lengkap:</span> {item.fullDesc}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
