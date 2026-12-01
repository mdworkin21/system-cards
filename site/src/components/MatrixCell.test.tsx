import { render } from "@testing-library/react";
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

it("shows each review state in the verification cell, readable without the glyph", () => {
  const ds = makeDataset([]);
  const text = (verification: "full" | "partial" | "none") =>
    render(<MatrixCell card={makeCard({ verification })} cell={{ kind: "verification" }} ds={ds} />).container
      .textContent;
  expect(text("none")).toBe("◇Not yet verified");
  expect(text("partial")).toBe("◈Partly verified");
  expect(text("full")).toBe("◆Verified");
});
