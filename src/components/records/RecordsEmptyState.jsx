//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { List, Plus } from "lucide-react";

//------------------------------------------------------------------
//Style
//------------------------------------------------------------------
const _s = {
  emptyWrapper:
    "text-center py-16 bg-white rounded-2xl border border-slate-200",
  emptyIconWrapper:
    "w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4",
  emptyTitle: "text-lg font-semibold text-slate-900 mb-2",
  emptyText: "text-slate-500 mb-4",
};

//------------------------------------------------------------------
//Cmp: RecordsEmptyState
//------------------------------------------------------------------
export default function RecordsEmptyState({ filters, canCreate }) {
  //filter fields
  const hasActiveFilters =
    filters.search ||
    filters.department !== "all" ||
    filters.category !== "all";

  //view
  return (
    <div className={_s.emptyWrapper}>
      <div className={_s.emptyIconWrapper}>
        <List className="h-8 w-8 text-slate-400" />
      </div>

      <h3 className={_s.emptyTitle}>No records found</h3>

      <p className={_s.emptyText}>
        {hasActiveFilters
          ? "Try adjusting your filters"
          : "Get started by creating your first record"}
      </p>

      {canCreate && !hasActiveFilters && (
        <Link to={createPageUrl("RecordCreate")}>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Record
          </Button>
        </Link>
      )}
    </div>
  );
}
//------------------------------------------------------------------