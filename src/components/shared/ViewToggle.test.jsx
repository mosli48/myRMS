//------------------------------------------------------------------
//Test Cmp ViewToggle
//Imports
//------------------------------------------------------------------
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ViewToggle from "./ViewToggle";

//------------------------------------------------------------------
//Test Setup
//------------------------------------------------------------------
const GRID = "grid"
const LIST = "list"

//setup render
function setup(initialValue = GRID) {
  //
  const onChange = vi.fn();
  const user = userEvent.setup();

  render(<ViewToggle value={initialValue} onChange={onChange} />);

  const gridButton = screen.getByRole("button", { name: /grid view/i });
  const listButton = screen.getByRole("button", { name: /list view/i });

  return { user, onChange, gridButton, listButton };
}


//------------------------------------------------------------------
//Tests
//------------------------------------------------------------------
describe("ViewToggle", () => {
  //
  test("renders both view buttons", () => {
    const { gridButton, listButton } = setup();
    expect(gridButton).toBeInTheDocument();
    expect(listButton).toBeInTheDocument();
  });


  //
  test.each([
    [GRID, "true"],
    [LIST, "false"],
  ])(
    "marks %s as active",
    (value, gridPressed) => {
      const { gridButton, listButton } = setup(value);
      expect(gridButton).toHaveAttribute("aria-pressed", gridPressed);
      expect(listButton).not.toHaveAttribute("aria-pressed", gridPressed);
    }
  );

  //
  test("calls onChange when clicking inactive view", async () => {
    const { user, listButton, onChange } = setup(GRID);
    await user.click(listButton);
    expect(onChange).toHaveBeenCalledWith(LIST);
  });

  //
  test("does not call onChange when clicking active view", async () => {
    const { user, gridButton, onChange } = setup(GRID);
    await user.click(gridButton);
    expect(onChange).not.toHaveBeenCalled();
  });
});
//------------------------------------------------------------------
