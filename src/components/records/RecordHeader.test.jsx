import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, test, expect, vi } from "vitest";
import RecordHeader from "./RecordHeader";

const GRID = "grid";
const LIST = "list";

function setup({ viewMode = GRID, canCreate = true } = {}) {
  const onViewModeChange = vi.fn();
  const user = userEvent.setup();

  render(
    <MemoryRouter>
      <RecordHeader
        viewMode={viewMode}
        onViewModeChange={onViewModeChange}
        canCreate={canCreate}
      />
    </MemoryRouter>
  );

  return {
    user,
    onViewModeChange,

    title: screen.getByRole("heading", { name: /records/i }),
    subtitle: screen.getByText(/manage and organize your records/i),
    gridButton: screen.getByRole("button", { name: /grid view/i }),
    listButton: screen.getByRole("button", { name: /list view/i }),

    queryCreateButton: () => screen.queryByRole("button", { name: /new record/i }),
    getCreateButton: () => screen.getByRole("button", { name: /new record/i }),
  };
}

//
describe("RecordHeader", () => {
  test("renders title and subtitle", () => {
    const { title, subtitle } = setup();
    expect(title).toBeInTheDocument();
    expect(subtitle).toBeInTheDocument();
  });

  test("passes correct viewMode to ViewToggle", () => {
    const { gridButton, listButton } = setup({ viewMode: GRID });
    expect(gridButton).toHaveAttribute("aria-pressed", "true");
    expect(listButton).toHaveAttribute("aria-pressed", "false");
  });

  test("calls onViewModeChange when switching views", async () => {
    const { user, listButton, onViewModeChange } = setup({ viewMode: GRID,});
    await user.click(listButton);
    expect(onViewModeChange).toHaveBeenCalledWith(LIST);
  });

  test("renders create button when canCreate is true", () => {
    const { getCreateButton } = setup({ canCreate: true });
    expect(getCreateButton()).toBeInTheDocument();
  });

  test("does not render create button when canCreate is false", () => {
    const { queryCreateButton } = setup({ canCreate: false });
    expect(queryCreateButton()).not.toBeInTheDocument();
  });
});
