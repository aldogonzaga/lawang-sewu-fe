export function ticketStatusMeta(status) {
  switch (status) {
    case 'Unused':
    case 'Selesai':
      return { label: 'Unused', cls: 'bg-[#B2DB7C] text-white' };
    case 'Used':
      return { label: 'Used', cls: 'bg-[#DA5555] text-white' };
    case 'Batal':
      return { label: 'Batal', cls: 'bg-[#DA5555] text-white' };
    case 'Menunggu':
      return { label: 'Menunggu', cls: 'bg-[#F0AD4E] text-white' };
    default:
      return { label: status || 'Expired', cls: 'bg-[#858585] text-white' };
  }
}

export function isTicketLocked(ticket) {
  return (
    Boolean(ticket?.locked) ||
    ['Used', 'Expired', 'Batal'].includes(ticket?.status)
  );
}
