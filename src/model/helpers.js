//------------------------------------------------------------------
//Consts
//------------------------------------------------------------------
//Base url
const BASE_URL = import.meta.env.VITE_API_URL; // + "/api" ;
console.log("BU: ", BASE_URL)
const DEFLAULT_FILTER = '?department=all&category=all&status=all&confidentiality=all'

//------------------------------------------------------------------
//Helpers
//------------------------------------------------------------------
//buildQueryString
export function buildQueryString(params = {}) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.append(key, value);
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : "";
}

//fetchData
export async function fetchData(endpoint, extra="") {
  try {
    //
    let queryString = extra ? buildQueryString(extra) : ""
    if ( queryString === DEFLAULT_FILTER ) queryString = ""

    //
    //if(endpoint === "filtrecords") endpoint = "records"; console.log("EP: ", endpoint)
    console.log("BU: ", BASE_URL, "  ", endpoint, "   ", queryString  )
    const url01 = `${BASE_URL}/${endpoint}${queryString}` ; console.log("URL001: ", url01)

    const response = await fetch(
      url01, 
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        }
      }    
    );
    
    if (!response.ok) {
      throw new Error(`Network response was not ok: ${response.status} ${response.statusText}`);
    }

    //console.log("RPS: ", response)
    const data = await response.json();
    if( endpoint === "records" ) console.log("Data: ", data)
    return data;
  } catch (error) {
    console.error("Fetch error:", error);
    throw error;
  }
}

//------------------------------------------------------------------
//request: Core request handler
//------------------------------------------------------------------
export async function request(endpoint, {
  method = "GET",
  query = {},
  body = null,
  headers = {},
} = {}) {
  try {
    const queryString = buildQueryString(query);
    const response = await fetch(
      `${BASE_URL}/${endpoint}${queryString}`, 
      {
        method,
        headers: {
          "Content-Type": "application/json",
          ...headers,
        },
        body: body ? JSON.stringify(body) : null,
      });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `HTTP ${response.status}: ${response.statusText} - ${errorText}`
      );
    }

    // No content
    if (response.status === 204) return null;

    //content to return
    const data = await response.json();
    return { data }
  } catch (error) {
    console.error(`[API ${method}] ${endpoint} failed:`, error); //throw error;
    return { error }
  }
}

//------------------------------------------------------------------
//CRUD operations
//------------------------------------------------------------------

//------------------------------------------------------------------
//Local data provider (Json server proxyed by Express server)
//
//json server: http://localhost:3010
//proxy: http://localhost:4000/api
//
//------------------------------------------------------------------
//Read
export async function readData(endpoint, query={}) {
    return request(endpoint, {
        method: "GET",
        query,
    });
}

//Create
export async function createData(endpoint, payload) {
  console.log("PL:", payload)
  return request(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}

//Update
export async function updateData(endpoint, id, payload) {
  console.log("PL", payload)
  return request(`${endpoint}/${id}`, {
    method: "PUT", // or PATCH
    body: payload,
    query: { id }
  });
}

//Delete
export async function deleteData(endpoint, id) {
  return request(`${endpoint}/${id}`, {
    method: "DELETE",
  });
}

//------------------------------------------------------------------
//Supabase data provider
//
//project id: .....
//API key: ......
//
//------------------------------------------------------------------

//
const sb_fetchData = null 
    // await supabase
    //   .from(TB_RECORDS_01)
    //   .select("*")
    //   .order("created_at", { ascending: false });


//
const sb_readData = null 
    // await supabase
    //   .from(TB_RECORDS_01)
    //   .select("*")
    //   .eq("id", id)
    //   .single();
    
//
const sb_createData = null
    // await supabase
    //   .from(TB_RECORDS_01)
    //   .insert(payload)
    //   .select()
    //   .single();

//
const sb_updateData = null
    // await supabase
    //   .from(TB_RECORDS_01)
    //   .update({ notes })
    //   .eq("id", id);

//------------------------------------------------------------------
//Data access layer
//------------------------------------------------------------------
export const getDataAccessLayer = {
  local: { 
    fetchData, readData, createData, updateData 
  },

  supabase: { 
    fetchData : sb_fetchData, 
    readData : sb_readData, 
    createData : sb_createData, 
    updateData : sb_updateData
  }
}
//------------------------------------------------------------------