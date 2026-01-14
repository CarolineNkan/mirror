import sustainability from "../data/sustainability.json";

export function calculateTransparencyStatus() {
  const CURRENT_YEAR = 2024;

  return sustainability.map((record) => {
    const hasBaseline =
      record.baseline_emissions_tco2 !== undefined;
    const hasCurrent =
      record.current_emissions_tco2 !== undefined;
    const hasTarget =
      record.target_reduction_percent !== undefined;

    const yearsOld =
      CURRENT_YEAR - record.reporting_year;

    let status = "❌ Insufficient evidence";

    if (hasBaseline && hasCurrent && hasTarget) {
      if (yearsOld === 0) {
        status = "✅ Fully measurable";
      } else {
        status = "⚠️ Partial data";
      }
    }

    return {
      loan_id: record.loan_id,
      transparency_status: status,
      reporting_year: record.reporting_year
    };
  });
}
