import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { SearchModal } from "./SearchModal";

describe("SearchModal", () => {
  it("searches problems and links to the detail page", async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <SearchModal open onClose={onClose} />
      </MemoryRouter>,
    );

    const input = screen.getByPlaceholderText("Search topics, problems, patterns...");
    await user.type(input, "two sum");
    const link = (await screen.findAllByRole("link", { name: /Two Sum/i })).find((el) =>
      el.getAttribute("href") === "/problems/two-sum",
    );
    expect(link).toBeDefined();
    expect(link).toHaveAttribute("href", "/problems/two-sum");
    await user.click(link!);
    expect(onClose).toHaveBeenCalled();
  });
});
