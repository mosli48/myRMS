//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React from "react";
import RecordCard from "./RecordCard";

//------------------------------------------------------------------
//Style
//------------------------------------------------------------------
const _s = {
  gridBase: "grid gap-4",
  gridColsGrid: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  gridColsList: "grid-cols-1",
};

//------------------------------------------------------------------
//Cmp: RecordsList
//------------------------------------------------------------------
export default function RecordsList({ records, viewMode }) {
  //
  return (
    <div
      className={`${_s.gridBase} ${
        viewMode === "grid" ? _s.gridColsGrid : _s.gridColsList
      }`}
    >
      {records.map((record) => (
        <RecordCard key={record.id} record={record} />
      ))}
    </div>
  );
}
//------------------------------------------------------------------