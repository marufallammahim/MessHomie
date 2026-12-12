/**
 * Formats integer paisa without converting the amount to a floating-point number.
 * Input is a decimal-free integer string to avoid JS number precision loss.
 */
export function formatPaisa(paisa: bigint, currency = "BDT"): string {
  const negative = paisa < 0n;
  const absolute = negative ? -paisa : paisa;
  const whole = absolute / 100n;
  const fraction = (absolute % 100n).toString().padStart(2, "0");
  const sign = negative ? "-" : "";
  return `${sign}${currency} ${whole.toString()}.${fraction}`;
}
