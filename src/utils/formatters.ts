export function formatPrice(price: number): string {
  if (price === undefined || price === null || isNaN(price)) return '0 so‘m';
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so‘m';
}

export function formatDate(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString('uz-UZ', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (e) {
    return dateStr;
  }
}

export function formatPhone(val: string): string {
  // Cleans and formats phone to +998 (XX) XXX-XX-XX
  const digits = val.replace(/\D/g, '');
  if (!digits.startsWith('998')) {
    return '+998 ';
  }
  let res = '+998 ';
  if (digits.length > 3) res += '(' + digits.substring(3, 5);
  if (digits.length >= 5) res += ') ' + digits.substring(5, 8);
  if (digits.length >= 8) res += '-' + digits.substring(8, 10);
  if (digits.length >= 10) res += '-' + digits.substring(10, 12);
  return res;
}
