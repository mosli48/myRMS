//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import { Skeleton } from "@/components/ui/skeleton";
import React from "react";


//------------------------------------------------------------------
//StatsCardSuspense
//------------------------------------------------------------------
export const StatsCardSuspense = () => (
  <>
    {[1, 2, 3, 4].map((i) =>
      <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100">
        <Skeleton className="h-4 w-24 mb-2" />
        <Skeleton className="h-8 w-16" />
      </div>
    )}
  </>
)

//------------------------------------------------------------------
//ExpiringRecordsSuspense
//------------------------------------------------------------------
export const ExpiringRecordsSuspense = () => (
  <div className="bg-white rounded-2xl p-6 border border-slate-100">
    <Skeleton className="h-6 w-48 mb-4" />
    <div className="space-y-3">
      {[1, 2, 3].map((i) =>
        <Skeleton key={i} className="h-16 w-full rounded-xl" />
      )}
    </div>
  </div>
)

//------------------------------------------------------------------
//DepartmentChartSuspense
//------------------------------------------------------------------
export const DepartmentChartSuspense = () => (
  <>
    <div className="bg-white rounded-2xl p-6 border border-slate-100">
      <Skeleton className="h-6 w-48 mb-6" />
      <Skeleton className="h-64 w-full" />
    </div>
    <div className="bg-white rounded-2xl p-6 border border-slate-100">
      <Skeleton className="h-6 w-48 mb-6" />
      <Skeleton className="h-64 w-full" />
    </div>
  </>
)

//------------------------------------------------------------------
//StatusChartSuspense
//------------------------------------------------------------------
export const StatusChartSuspense = () => (
  <>
    <div className="bg-white rounded-2xl p-6 border border-slate-100">
      <Skeleton className="h-6 w-48 mb-6" />
      <Skeleton className="h-64 w-full" />
    </div>
    <div className="bg-white rounded-2xl p-6 border border-slate-100">
      <Skeleton className="h-6 w-48 mb-6" />
      <Skeleton className="h-64 w-full" />
    </div>
  </>
)


//------------------------------------------------------------------
//RecentActivitySuspense
//------------------------------------------------------------------
export const RecentActivitySuspense = () => (
  <div className="bg-white rounded-2xl p-6 border border-slate-100">
    <Skeleton className="h-6 w-48 mb-4" />
    <div>Loading...</div>
    <div className="space-y-4">
      {[1, 2, 3, 4, 5].map((i) =>
        <div key={i} className="flex items-center gap-3">
          <Skeleton className="h-9 w-9 rounded-lg" />
          <div className="flex-1">
            <Skeleton className="h-4 w-full mb-1" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
      )}
    </div>
  </div>
)


//------------------------------------------------------------------
//
//------------------------------------------------------------------
// components/records/RecordSkeletonCard.jsx


//------------------------------------------------------------------
//
//------------------------------------------------------------------
export function RecordSkeletonCard() {
const _s = {
  card: "bg-white rounded-xl border border-slate-200 p-5",
  cardFooter: "flex gap-2 mt-4 pt-4 border-t",
};

  return (
    <div className={_s.card}>
      <Skeleton className="h-5 w-24 mb-3" />
      <Skeleton className="h-5 w-full mb-2" />
      <Skeleton className="h-4 w-3/4" />
      <div className={_s.cardFooter}>
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
    </div>
  );
}


//------------------------------------------------------------------
//RecordsSkeletonGrid
//------------------------------------------------------------------
export function RecordsSkeletonGrid({ viewMode }) {
const _s = {
  gridBase: "grid gap-4",
  gridColsGrid: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  gridColsList: "grid-cols-1",
};

  return (
    <div
      className={`${_s.gridBase} ${
        viewMode === "grid" ? _s.gridColsGrid : _s.gridColsList
      }`}
    >
      {[...Array(6)].map((_, i) => (
        <RecordSkeletonCard key={i} />
      ))}
    </div>
  );
}
//------------------------------------------------------------------
