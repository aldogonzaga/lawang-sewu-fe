import { Clock } from 'lucide-react';
import { HistoryPagination, TicketHistoryRow } from '../components/VisitorVisuals';

export default function HistoryPage({
  ticketsCount,
  paginatedTickets,
  historyPage,
  totalPages,
  onPageChange,
  onOpenTicket,
  onOrderTicket,
}) {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 md:px-6 lg:px-10 pt-6 md:pt-8 lg:pt-10 pb-12">
      <div className="rounded-3xl overflow-hidden bg-white border border-[#E4D7BE] shadow-lg">
        <div className="relative z-10 flex items-center justify-between gap-4 bg-[#FFF1D6] px-6 md:px-8 py-5 md:py-6 shadow-[0_3px_6px_rgba(0,0,0,0.12)]">
          <div className="flex items-center gap-3 md:gap-4">
            <Clock className="w-7 h-7 md:w-9 md:h-9 text-[#18211C]" />
            <h1
              className="text-2xl md:text-[30px] lg:text-[32px] font-bold text-[#18211C]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Riwayat Tiket
            </h1>
          </div>
          <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-[#1B3B2B]/10 text-[#1B3B2B] text-xs font-semibold">
            {ticketsCount} tiket
          </span>
        </div>

        <div className="p-4 md:p-6 lg:p-8 space-y-4 md:space-y-5">
          {paginatedTickets.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D8CEBC] bg-[#FBF8EF] px-6 py-12 text-center space-y-3">
              <p className="text-sm font-semibold text-[#18211C]">Belum ada riwayat tiket</p>
              <p className="text-xs text-[#5A625D]">
                Pesan tiket kunjungan Anda terlebih dahulu untuk melihat e-tiket di sini.
              </p>
              <button
                type="button"
                onClick={onOrderTicket}
                className="h-9 px-5 rounded-full bg-[#1B3B2B] text-[#FAF4E8] text-xs font-semibold cursor-pointer"
              >
                Pesan Tiket Sekarang
              </button>
            </div>
          ) : (
            <>
              {paginatedTickets.map((item) => (
                <TicketHistoryRow
                  key={`web-history-${item.id}`}
                  item={item}
                  onOpen={onOpenTicket}
                />
              ))}
              <div className="pt-2">
                <HistoryPagination
                  page={historyPage}
                  totalPages={totalPages}
                  onChange={onPageChange}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
