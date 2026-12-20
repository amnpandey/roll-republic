const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatINR(amount: number) {
  return inr.format(amount);
}

export function formatSpice(level: number) {
  return ["Mild", "Medium", "Hot", "Republic Hot"][level - 1] ?? "Medium";
}
