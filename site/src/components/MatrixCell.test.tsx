import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { expect, it } from "vitest";
import { makeCard, makeDataset, quote } from "../test/fixtures";
import { MatrixCell } from "./MatrixCell";

it("shows a reported tier with no rung as the raw term alone", () => {
  const card = makeCard({
    normalizedTier: null,
    facts: { "framework.tier": { status: "reported", value: "CB-1", cite: quote(4, "designated CB-1 here") } },
  });
  const { container } = render(<MatrixCell card={card} cell={{ kind: "tier" }} ds={makeDataset([card])} />);
  expect(container.textContent).toBe("CB-1");
});

it("marks a card no person has verified and leaves a fully verified one unmarked", () => {
  const ds = makeDataset([]);
  const text = (verification: "full" | "partial" | "none") =>
    render(<MatrixCell card={makeCard({ verification })} cell={{ kind: "model" }} ds={ds} />, {
      wrapper: MemoryRouter,
    }).container.textContent;
  expect(text("none")).toBe("Model XUnverified");
  expect(text("partial")).toBe("Model XPartly verified");
  expect(text("full")).toBe("Model X");
});
