export function calculateGreenSignal({
  esgScore,
  capitalPerPercentUSD
}) {
  if (esgScore >= 75 && capitalPerPercentUSD <= 3000000) {
    return "🟢 Efficient impact";
  }

  if (
    (esgScore >= 50 && esgScore < 75) ||
    (capitalPerPercentUSD > 3000000 &&
     capitalPerPercentUSD <= 6000000)
  ) {
    return "🟡 Moderate impact";
  }

  return "🔴 Capital-heavy / low impact";
}
