"use client";

import { useState } from "react";

// Show lakh amounts with Indian-style number grouping and one decimal place.
const formatLakhs = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
  }).format(amount);

export default function InflationCalculator() {
  // These values control the sliders. Changing one causes this component to redraw.
  const [cost, setCost] = useState(25);
  const [years, setYears] = useState(12);
  const [inflation, setInflation] = useState(6);

  // Apply compound inflation: today's cost × (1 + yearly rate) ^ number of years.
  const futureCost = cost * (1 + inflation / 100) ** years;

  // Scale both bars against the larger amount so they can be compared visually.
  const maximumCost = Math.max(cost, futureCost);
  const todayBarHeight = (cost / maximumCost) * 100;
  const futureBarHeight = (futureCost / maximumCost) * 100;

  // Keep the slider details together so one shared template can render all three.
  const inputs = [
    {
      label: "Cost today",
      value: cost,
      min: 1,
      max: 200,
      suffix: "lakh",
      onChange: setCost,
    },
    {
      label: "Years from now",
      value: years,
      min: 1,
      max: 40,
      suffix: "years",
      onChange: setYears,
    },
    {
      label: "Assumed inflation per year",
      value: inflation,
      min: 0,
      max: 15,
      suffix: "%",
      onChange: setInflation,
    },
  ];

  return (
    <div className="calculator">
      <div className="calculator-controls">
        {inputs.map((input) => (
          <label className="range-control" key={input.label}>
            {/* The label connects the slider to its description for accessibility. */}
            <span className="range-heading">
              <span>{input.label}</span>
              <strong>
                {input.label === "Cost today" ? "₹" : ""}
                {input.value}
                {input.label === "Cost today" ? " lakh" : ` ${input.suffix}`}
              </strong>
            </span>
            {/* Range inputs return text; convert it to a number before updating state. */}
            <input
              aria-label={input.label}
              max={input.max}
              min={input.min}
              onChange={(event) => input.onChange(Number(event.target.value))}
              type="range"
              value={input.value}
            />
          </label>
        ))}
      </div>
      {/* Announce updated results to screen readers when a slider changes. */}
      <div aria-live="polite" className="calculator-result">
        {/* The bars are decorative; the exact amounts are written out below. */}
        <div className="chart" aria-hidden="true">
          <div className="chart-column chart-today">
            <span style={{ height: `${todayBarHeight}%` }} />
          </div>
          <div className="chart-column chart-future">
            <span style={{ height: `${futureBarHeight}%` }} />
          </div>
        </div>
        <div className="chart-labels">
          <div>
            <span>Today</span>
            {/* formatLakhs keeps these results readable for large amounts. */}
            <strong>₹{formatLakhs(cost)} lakh</strong>
          </div>
          <div>
            <span>In {years} years</span>
            <strong>₹{formatLakhs(futureCost)} lakh</strong>
          </div>
        </div>
        <p className="calculator-note">
          An estimate using the steady inflation rate you choose. Actual costs
          will differ. No investment return is assumed.
        </p>
      </div>
    </div>
  );

}