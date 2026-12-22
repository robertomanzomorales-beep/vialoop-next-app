/** Chilean numbers can be entered locally. Keep a supplied international prefix. */
export function contactPhone(value: unknown) {
  if (typeof value !== "string" || value.length > 40) return null;
  const input = value.trim();
  if (!/^\+?[0-9 ().\u00a0\u202f-]+$/.test(input)) return null;

  const compact = input.replace(/[^\d+]/g, "").replace(/^00/, "+");
  const local = compact.match(/^(?:\+?56)?([2-9]\d{8})$/)?.[1];
  if (local) {
    const prefix = /^[29]/.test(local) ? 1 : 2;
    return {
      number: "+56" + local,
      label: `+56 ${local.slice(0, prefix)} ${local.slice(prefix, 5)} ${local.slice(5)}`,
    };
  }
  if (compact.startsWith("+56") || !/^\+[1-9]\d{6,14}$/.test(compact)) return null;
  return { number: compact, label: input };
}
