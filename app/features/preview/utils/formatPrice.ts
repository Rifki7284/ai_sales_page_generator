export default function formatPrice(amount: number) {
  return new Intl.NumberFormat("id-ID").format(amount);
}
