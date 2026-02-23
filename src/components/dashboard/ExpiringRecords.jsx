//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl, cn } from '@/lib/utils';
import { Clock, ChevronRight } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

//------------------------------------------------------------------
//Style
//------------------------------------------------------------------
const _s = {
  separator: "border-t border-grey my-0 mb-3 p-0",
  card: "bg-white rounded-2xl border border-slate-100 p-6",

  header: "flex items-center justify-between mb-4",
  title: "text-lg font-semibold text-slate-900",
  viewAllLink:
    "text-sm text-slate-500 hover:text-slate-900 flex items-center gap-1",

  emptyWrapper: "text-center py-8",
  emptyIconWrapper:
    "w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-3",
  emptyText: "text-slate-500 text-sm",

  list: "space-y-3",
  listItem:
    "block p-3 rounded-xl hover:bg-slate-50 transition-colors border border-slate-100",

  itemRow: "flex items-start justify-between gap-3",
  itemContent: "flex-1 min-w-0",
  itemTitle: "text-sm font-medium text-slate-900 truncate",
  itemDepartment: "text-xs text-slate-500 mt-0.5",

  badgeBase: "flex-shrink-0",
  badgeDanger: "border-red-200 bg-red-50 text-red-700",
  badgeWarning: "border-amber-200 bg-amber-50 text-amber-700",
  badgeNeutral: "border-slate-200 bg-slate-50 text-slate-700",
};


//------------------------------------------------------------------
//ExpiringRecords
//------------------------------------------------------------------
export default function ExpiringRecords({ expiring_records }) {

  //
  return (
    <div className={_s.card}  style={{ borderColor: "gray" }}>
      <div className={_s.header}>
        <h3 className={_s.title}>Expiring Soon</h3>
        
        <Link
          to={createPageUrl("Records") + "?filter=expiring"}
          className={_s.viewAllLink}
        >
          View all <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
<div className={_s.separator} style={{ borderColor: "gray" }} />

      {expiring_records.length === 0 ? (
        <div className={_s.emptyWrapper}>
          <div className={_s.emptyIconWrapper}>
            <Clock className="h-6 w-6 text-emerald-500" />
          </div>
          <p className={_s.emptyText}>No records expiring soon</p>
        </div>
      ) : (
        <div className={_s.list}>
          {expiring_records.map((record) => (
            <Link
              key={record.id}
              to={createPageUrl("RecordDetail") + `?id=${record.id}`}
              className={_s.listItem}
            >
              <div className={_s.itemRow}>
                <div className={_s.itemContent}>
                  <p className={_s.itemTitle}>{record.title}</p>
                  <p className={_s.itemDepartment}>{record.department}</p>
                </div>

                <Badge
                  variant="outline"
                  className={cn(
                    _s.badgeBase,
                    record.daysUntilExpiry <= 7
                      ? _s.badgeDanger
                      : record.daysUntilExpiry <= 30
                        ? _s.badgeWarning
                        : _s.badgeNeutral
                  )}
                >
                  {record.daysUntilExpiry === 0
                    ? "Today"
                    : record.daysUntilExpiry === 1
                      ? "1 day"
                      : `${record.daysUntilExpiry} days`}
                </Badge>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
//------------------------------------------------------------------
