// An Intempt failure must never break the cart or an order.
export function track(method, arg) {
  try {
    window.intempt?.[method]?.(arg)?.catch?.(() => {})
  } catch {}
}
