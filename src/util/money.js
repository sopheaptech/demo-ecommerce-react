// format currency
export function formatCurrency(amoutCent) {
  return `$${(amoutCent / 100).toFixed(2)}`;
}
