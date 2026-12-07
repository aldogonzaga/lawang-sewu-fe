// Helper format mata uang
export const formatRupiah = (amount) => {
  return `Rp ${Number(amount || 0).toLocaleString('id-ID')}`;
};
