//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import { create } from "zustand";
import { useQuery } from '@tanstack/react-query'
import { getDataAccessLayer } from "@/model/helpers"

//
const URL_DS_STORAGE_01 = "TODO"
const DATA_SOURCE = import.meta.env.VITE_DATA_SOURCE || "local"
const { fetchData, readData, createData, updateData } = getDataAccessLayer[DATA_SOURCE]

//------------------------------------------------------
//HTTP Header (Authentication + Authorization)
//------------------------------------------------------
const get_header_appjson_token_02_sb2 = (contentType = "json") => ({
  apikey: API_KEY_v2,
  Authorization: `Bearer ${API_KEY_v2}`,
  "Content-Type": `application/${contentType}`
});


//---------------------------------------------------------
//For React Query options: cache, ...
const UQ_OPTIONS = {
  staleTime: 1000 * 60, // 1 minute
  cacheTime: 1000 * 60 * 5, // 5 minutes
  refetchOnWindowFocus: false,
}

//---------------------------------------------------------
//Hook useEntities: to get Data
//name: entities name (default records).
//extra: filter, or anynother data to pass to the query.
//---------------------------------------------------------
export const useEntities = (name, extra = null) => {
  //
  let key = name, adapter = null, endpoint = name
  if (name === "stats") adapter = dt => dt?.[0] ?? {}

  //adpat the path (shared)
  if (name === "expiring_records") endpoint = "expirecords"
  if (name === "department_counts") endpoint = "depcounts"
  if (name === "status_counts") endpoint = "staCounts"
  if (name === "filtered_records") endpoint = "filtrecords"

  //default value
  const defaults = {
    stats: {},
    user: {},
    records: [],
    expiring_records: [],
    recent_activity: [],
    notifications: []
  }

  //
  const { data, isLoading, error } = useQuery({
    queryKey: [extra?.search ? extra.search : key],
    queryFn: async () => {
      const data = await fetchData(endpoint, extra);
      return data
    },
    ...UQ_OPTIONS
  })

  //
  if (error) {
    console.log(endpoint, " - ", error)
  }

  //
  if (endpoint === "filtrecords") console.log("XP: ", data)
  const entityData = data?.[name] ?? data
  return {
    data: adapter ? adapter(entityData) : entityData ?? defaults[name],
    isLoading,
    error: error?.message ?? null
  }
}

//------------------------------------------------------------------
//zustandStore: useRecordStore
//
//------------------------------------------------------------------
export const useRecordStore = create((set, get) => ({
  records: [],
  record: null,
  loading: false,
  error: null,

  /* ----------------------------
   * Helpers
   * ---------------------------- */
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  /* ----------------------------
   * Fetch all records
   * ---------------------------- */
  fetchRecords: async () => {
    set({ loading: true, error: null });

    const { data, error } = readData("records")

    if (error) {
      set({ error: error.message, loading: false });
      return;
    }

    set({ records: data, loading: false });
  },

  /* ----------------------------
   * Fetch record by ID
   * ---------------------------- */
  fetchRecord: async (id) => {
    set({ loading: true, error: null });

    const { data, error } = await readData("records", { id })

    if (error) {
      console.log("ERROR")
      set({ error: error.message, loading: false });
      return;
    }

    //
    set({ record: data[0], loading: false });
    return Array.isArray(data) ? data[0] : data;
  },

  /* ----------------------------
   * Add record
   * ---------------------------- */
  addRecord: async (value) => {
    set({ loading: true, error: null });

    const { data, error } = createData("records", value)

    if (error) {
      set({ error: error.message, loading: false });
      return false;
    }

    set((state) => ({
      records: [data, ...state.records],
      loading: false,
    }));

    return true;
  },

  /* ----------------------------
   * Patch record notes
   * ---------------------------- */
  editRecord: async (id, value) => {
    set({ loading: true, error: null });

    const { error } = updateData("records", id, value)

    if (error) {
      set({ error: error.message, loading: false });
      return;
    }

    set({
      error,
      loading: false,
    });
  },


  //---------------------------------------------------------------
  // Upload record attachments
  //---------------------------------------------------------------
  uploadFileCV: async (cv_file) => {
    const fileFromFormData = cv_file.get("file");
    const filename = cv_file.get("filename");

    //
    await fetch(
      `${URL_DS_STORAGE_01}/${filename}`,
      {
        method: "POST",
        headers: get_header_appjson_token_02_sb2(),
        body: fileFromFormData
      }
    );

    //
    return `${URL_DS_STORAGE_01}/${filename}`
  },
}));
//---------------------------------------------------------------