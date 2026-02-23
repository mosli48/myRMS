//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { createPageUrl } from '@/lib/utils';
import { Button } from "@/components/ui/button";
import ViewToggle from '@/components/shared/ViewToggle';

//------------------------------------------------------------------
//Style
//------------------------------------------------------------------
const _s = {
  headerWrapper: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
  headerTitle: "text-2xl font-bold text-slate-900",
  headerSubtitle: "text-slate-500 mt-1",
  actionsWrapper: "flex items-center gap-2",
  primaryButton: "bg-slate-900 hover:bg-slate-800 text-white",
};

//------------------------------------------------------------------
//Cmp: RecordHeader
//------------------------------------------------------------------
export default function RecordHeader({ viewMode, onViewModeChange, canCreate }) {
  return (
    <div className={_s.headerWrapper}>
      <div>
        <h1 className={_s.headerTitle}>Records</h1>
        <p className={_s.headerSubtitle}>Manage and organize your records</p>
      </div>

      <div className={_s.actionsWrapper}>
        <ViewToggle value={viewMode} onChange={onViewModeChange} />
        {canCreate && (
          <Link to={createPageUrl("RecordCreate")}>
            <Button className={_s.primaryButton}>
              <Plus className="h-4 w-4 mr-2" /> New Record
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
//------------------------------------------------------------------