import loans from "../data/loans.json";
import sustainability from "../data/sustainability.json";

export function calculateImpactEfficiency() {
  return loans.map((loan) => {
    const impact = sustainability.find(
      (s) => s.loan_id === loan.loan_id
    );

    if (!impact) return null;

    const emissionsAvoided =
      impact.baseline_emissions_tco2 - impact.current_emissions_tco2;

    const percentReduction =
      (emissionsAvoided / impact.baseline_emissions_tco2) * 100;

    const capitalPerPercent =
      loan.loan_amount_usd / percentReduction;

    const capitalPer1000Tons =
      loan.loan_amount_usd / (emissionsAvoided / 1000);

    return {
      loan_id: loan.loan_id,
      emissionsAvoided,
      percentReduction: percentReduction.toFixed(2),
      capitalPerPercentUSD: Math.round(capitalPerPercent),
      capitalPer1000TonsUSD: Math.round(capitalPer1000Tons)
    };
  });
}
