import loans from "../data/loans.json";
import sustainability from "../data/sustainability.json";

export function calculateESGScore() {
  const CURRENT_YEAR = 2024;

  return loans.map((loan) => {
    const impact = sustainability.find(
      (s) => s.loan_id === loan.loan_id
    );

    if (!impact) return null;

    // 1. Emissions reduction %
    const emissionsAvoided =
      impact.baseline_emissions_tco2 - impact.current_emissions_tco2;

    const reductionPercent =
      (emissionsAvoided / impact.baseline_emissions_tco2) * 100;

    let emissionsScore = 0;
    if (reductionPercent >= 20) emissionsScore = 40;
    else if (reductionPercent >= 10) emissionsScore = 30;
    else if (reductionPercent >= 5) emissionsScore = 20;
    else if (reductionPercent >= 1) emissionsScore = 10;

    // 2. Target achievement
    const targetProgress =
      (reductionPercent / impact.target_reduction_percent) * 100;

    let targetScore = 0;
    if (targetProgress >= 100) targetScore = 40;
    else if (targetProgress >= 75) targetScore = 30;
    else if (targetProgress >= 50) targetScore = 20;
    else if (targetProgress > 0) targetScore = 10;

    // 3. Reporting consistency
    let reportingScore = 0;
    const yearsOld = CURRENT_YEAR - impact.reporting_year;

    if (yearsOld === 0) reportingScore = 20;
    else if (yearsOld <= 2) reportingScore = 10;

    const totalESGScore =
      emissionsScore + targetScore + reportingScore;

    return {
      loan_id: loan.loan_id,
      esg_score: totalESGScore,
      emissionsScore,
      targetScore,
      reportingScore
    };
  });
}
