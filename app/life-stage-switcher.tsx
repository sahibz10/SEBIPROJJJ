"use client";

import { useState } from "react";

const stages = [
  {
    name: "First salary",
    description:
      "Build a steady foundation: understand your cash flow, set priorities and start investing with a plan.",
  },
  {
    name: "First home",
    description:
      "Decide how much to put down, how much to borrow and what to keep invested.",
  },
  {
    name: "Child’s education",
    description:
      "Estimate future education costs and make a plan that balances this goal with the rest of your finances.",
  },
  {
    name: "Retirement",
    description:
      "Explore how much you may need, when you could stop working and how to draw an income.",
  },
];

export default function LifeStageSwitcher() {
  const [selected, setSelected] = useState(1);

  return (
    <div className="life-stage-widget">
      <div aria-label="Choose a life stage" className="life-path" role="group">
        <div aria-hidden="true" className="path-line" />
        {stages.map((stage, index) => (
          <button
            aria-pressed={selected === index}
            className={`life-stop ${selected === index ? "life-stop-active" : ""}`}
            key={stage.name}
            onClick={() => setSelected(index)}
            type="button"
          >
            <span aria-hidden="true" className="life-icon">
              0{index + 1}
            </span>
            <span className="life-label">{stage.name}</span>
          </button>
        ))}
      </div>
      <p aria-live="polite" className="life-stage-description">
        {stages[selected].description}
      </p>
    </div>
  );
}
