import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Badge from "@/components/Badge";

describe("Badge", () => {
  it("renders active status", () => {
    render(<Badge status="active" />);
    expect(screen.getByText("active")).toBeInTheDocument();
  });

  it("renders cancelled status", () => {
    render(<Badge status="cancelled" />);
    expect(screen.getByText("cancelled")).toBeInTheDocument();
  });
});
