//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React, { useState, useContext } from "react";
import RecordsHeader from "@/components/records/RecordHeader";
import RecordFilters from "@/components/records/RecordFilters";
import { RecordsSkeletonGrid } from "@/components/shared/Suspenses";
import RecordsEmptyState from "@/components/records/RecordsEmptyState";
import RecordsList from "@/components/records/RecordsList";
import { AuthContext } from "@/App";
import { useEntities } from "@/model/stores/useRMSStore";
import { GenericEntitiesRenderer } from "@/components/shared/ErrorBoundary";
import { useTranslation } from "react-i18next";

//------------------------------------------------------------------
//Style
//------------------------------------------------------------------
const _s = {
  container: "space-y-6",
  resultsText: "text-sm text-slate-500 text-center",
};

//------------------------------------------------------------------
//Records
//------------------------------------------------------------------
export default function Records() {
  const { t } = useTranslation();
  const _t = (term, options) => t(`dashboard.${term}`, options);

  //Permissions
  const { canCreate } = useContext(AuthContext);

  //Gird | List
  const [viewMode, setViewMode] = useState("grid");
  const [filters, setFilters] = useState({
    search: "",
    department: "all",
    category: "all",
    status: "all",
    confidentiality: "all",
  });

  //Data
  const { data: filteredRecords, isLoading: recordsLoading, error: recordsError } =
    useEntities("filtered_records", filters );

  console.log("FL: ", filteredRecords)
  const { records = [], total = 0 } = filteredRecords || {};
  
  //View
  return (
    <div className={_s.container}>
      <RecordsHeader onViewModeChange={setViewMode}
        {...{ viewMode, canCreate }} //name, _t
      />

      <RecordFilters filters={filters} onFiltersChange={setFilters} />

      <GenericEntitiesRenderer
        //
        section_props={{
          loading: recordsLoading,
          error: recordsError,
          errorMessage: _t(`failed_to_load_dox`),
          fallback: <RecordsSkeletonGrid viewMode={viewMode} />
        }}

        //
        entities_props={{
          entities: records,
          EmptyListComponent: RecordsEmptyState,
          EntityListComponent: RecordsList,
          EntitiesFooter: () => (
            <p className={_s.resultsText}>
              Showing {records.length} of {total} records
            </p>),
          empty_props: { filters, canCreate },
          list_props: (data) => ({ records: data, viewMode })
        }}
      />
    </div>
  );
}
//------------------------------------------------------------------