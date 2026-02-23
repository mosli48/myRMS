//------------------------------------------------------------------
//Inports
//------------------------------------------------------------------
import { Grid3X3, List } from 'lucide-react';

//------------------------------------------------------------------
//Style
//------------------------------------------------------------------
const _s = {
  viewToggleWrapper: "flex items-center border border-slate-200 rounded-lg p-1 bg-white",
  viewToggleBtn: "p-1.5 rounded",
  viewToggleBtnActive: "bg-slate-100",
  iconSm: "h-4 w-4 text-slate-600",
};

//------------------------------------------------------------------
//Cmp: ViewToggle
//------------------------------------------------------------------
export default function ViewToggle({ value, onChange }) {
  return (
    <div className={_s.viewToggleWrapper}>
      <button
        type="button"
        aria-label="Grid view"
        aria-pressed={value === "grid"}
        onClick={() => value !== "grid" && onChange("grid")}
        className={`${_s.viewToggleBtn} ${value === "grid" ? _s.viewToggleBtnActive : ""}`}
      >
        <Grid3X3 className={_s.iconSm} />
      </button>
      
      <button
        type="button"
        aria-label="List view"
        aria-pressed={value === "list"}
        onClick={() => value !== "list" && onChange("list")}      
        className={`${_s.viewToggleBtn} ${value === "list" ? _s.viewToggleBtnActive : ""}`}
      >
        <List className={_s.iconSm} />
      </button>
    </div>
  );
}
//------------------------------------------------------------------
