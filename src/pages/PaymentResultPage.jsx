import { Calendar, CheckCircle2, Clock, Download, RotateCw, XCircle } from 'lucide-react';
import { TopRightCloudOrnament } from '../Ornaments';
import { BottomMegamendungOrnament, ResultTicketThumb } from '../components/VisitorVisuals';

export default function PaymentResultPage({
  paymentResult,
  onDownloadTicket,
  onOpenTicketDetail,
  onCheckStatus,
  isCheckingStatus,
  onRetryPayment,
  onBackHome,
}) {
  const isSuccess = paymentResult.status === 'success';
  const isPending = paymentResult.status === 'pending';

  return (
    <div className="relative flex-1 min-h-[700px] md:min-h-[580px] bg-[#FAF4E8] pt-12 md:py-14 pb-0 flex flex-col items-center justify-between md:justify-center text-center overflow-hidden">
      <TopRightCloudOrnament className="absolute -top-3 -right-5 opacity-85 md:opacity-65 z-0" />

      <div className="relative z-10 w-full max-w-[440px] md:max-w-xl mx-auto px-6 md:px-10 md:py-10 md:rounded-3xl md:bg-[#FFFDF9] md:border md:border-[#E4D7BE] md:shadow-md flex flex-col items-center space-y-5 md:space-y-6 my-auto pb-8">
        {isSuccess ? (
          <div className="w-[72px] h-[72px] md:w-20 md:h-20 rounded-full bg-[#6DBE2F] text-white flex items-center justify-center shadow-md">
            <CheckCircle2 className="w-12 h-12 stroke-[2.6]" />
          </div>
        ) : isPending ? (
          <div className="w-[72px] h-[72px] md:w-20 md:h-20 rounded-full bg-[#E59A24] text-white flex items-center justify-center shadow-md">
            <Clock className="w-12 h-12 stroke-[2.6]" />
          </div>
        ) : (
          <div className="w-[72px] h-[72px] md:w-20 md:h-20 rounded-full bg-[#DD4B4B] text-white flex items-center justify-center shadow-md">
            <XCircle className="w-12 h-12 stroke-[2.6]" />
          </div>
        )}

        <div className="space-y-2">
          <h2
            className="text-[26px] md:text-[32px] font-bold text-[#1B3B2B] leading-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {isSuccess
              ? 'Pemesanan Berhasil!'
              : isPending
                ? 'Menunggu Pembayaran'
                : 'Pemesanan Gagal!'}
          </h2>
          <p className="text-xs md:text-sm text-[#3F3A2E] leading-relaxed max-w-[260px] md:max-w-md mx-auto">
            {isSuccess
              ? 'Tiket Anda telah berhasil dipesan. Silakan unduh QR Code ini untuk masuk ke Museum Lawang Sewu'
              : isPending
                ? 'Pembayaran QRIS Anda belum selesai. Selesaikan pembayaran lalu klik Cek Status Pembayaran.'
                : 'Terjadi kendala saat proses pembayaran. Silakan coba lagi atau pilih metode pembayaran lainnya.'}
          </p>
        </div>

        <div
          className={`w-full max-w-[290px] md:max-w-md rounded-xl px-3 md:px-4 py-2.5 md:py-3.5 flex items-center gap-3 md:gap-4 text-left border ${
            isSuccess
              ? 'bg-[#FFFDF9] md:bg-[#FAF4E8] border-[#9AA89F] md:border-[#D8CEBC]'
              : isPending
                ? 'bg-[#FFFDF9] md:bg-[#FAF4E8] border-[#E5C88B]'
                : 'bg-[#E4E4E4] border-[#BDBDBD]'
          }`}
        >
          <ResultTicketThumb />
          <div className="space-y-1 min-w-0 flex-1">
            <div className="text-[11px] md:text-sm font-bold text-[#18211C] truncate">
              {paymentResult.ticket?.museum || 'Museum Lawang Sewu'}
            </div>
            <div className="flex items-center gap-1.5 text-[10px] md:text-xs text-[#3F3A2E]">
              <Calendar className="w-3 h-3 md:w-3.5 md:h-3.5 shrink-0" />
              <span>{paymentResult.ticket?.date || '27 November 2026'}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] md:text-xs text-[#3F3A2E]">
              <Clock className="w-3 h-3 md:w-3.5 md:h-3.5 shrink-0" />
              <span>{paymentResult.ticket?.time || '08.00 - 16.00 WIB'}</span>
            </div>
          </div>
        </div>

        {isSuccess ? (
          <div className="w-full max-w-[250px] md:max-w-md flex flex-col md:flex-row gap-2.5 md:gap-3 pt-1">
            <button
              type="button"
              onClick={() => onDownloadTicket(paymentResult.ticket)}
              className="w-full md:flex-1 h-10 md:h-11 rounded-full bg-[#173A2A] hover:bg-[#0F2A1E] text-[#FAF4E8] font-semibold text-xs md:text-sm inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>Unduh QR Code</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenTicketDetail(paymentResult.ticket)}
              className="w-full md:flex-1 h-10 md:h-11 rounded-full bg-[#FFFDF9] hover:bg-[#F5EFE2] border border-[#C9BEAA] text-[#18211C] font-semibold text-xs md:text-sm inline-flex items-center justify-center cursor-pointer"
            >
              <span>Lihat Detail Pesanan</span>
            </button>
          </div>
        ) : isPending ? (
          <div className="w-full max-w-[250px] md:max-w-md flex flex-col gap-2.5 pt-1">
            <div className="flex flex-col md:flex-row gap-2.5 md:gap-3">
              <button
                type="button"
                disabled={isCheckingStatus}
                onClick={() => onCheckStatus?.(paymentResult.ticket)}
                className="w-full md:flex-1 h-10 md:h-11 rounded-full bg-[#173A2A] hover:bg-[#0F2A1E] text-[#FAF4E8] font-semibold text-xs md:text-sm inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer disabled:opacity-60"
              >
                <RotateCw className={`w-3.5 h-3.5 md:w-4 md:h-4 ${isCheckingStatus ? 'animate-spin' : ''}`} />
                <span>{isCheckingStatus ? 'Memeriksa...' : 'Cek Status Pembayaran'}</span>
              </button>
              <button
                type="button"
                onClick={onBackHome}
                className="w-full md:flex-1 h-10 md:h-11 rounded-full bg-[#FFFDF9] hover:bg-[#F5EFE2] border border-[#C9BEAA] text-[#18211C] font-semibold text-xs md:text-sm inline-flex items-center justify-center cursor-pointer"
              >
                <span>Kembali ke Beranda</span>
              </button>
            </div>
            {paymentResult.redirectUrl && (
              <a
                href={paymentResult.redirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#1B3B2B] underline hover:text-[#0F2A1E]"
              >
                Buka Halaman Pembayaran Midtrans
              </a>
            )}
          </div>
        ) : (
          <div className="w-full max-w-[250px] md:max-w-md flex flex-col md:flex-row gap-2.5 md:gap-3 pt-1">
            <button
              type="button"
              onClick={onRetryPayment}
              className="w-full md:flex-1 h-10 md:h-11 rounded-full bg-[#173A2A] hover:bg-[#0F2A1E] text-[#FAF4E8] font-semibold text-xs md:text-sm inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>Coba Lagi</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="w-full md:flex-1 h-10 md:h-11 rounded-full bg-[#FFFDF9] hover:bg-[#F5EFE2] border border-[#C9BEAA] text-[#18211C] font-semibold text-xs md:text-sm inline-flex items-center justify-center cursor-pointer"
            >
              <span>Kembali ke Beranda</span>
            </button>
          </div>
        )}
      </div>

      <div className="md:hidden pointer-events-none select-none w-full mt-auto relative z-0 leading-none">
        <BottomMegamendungOrnament className="w-full h-28 block align-bottom" />
      </div>
    </div>
  );
}
