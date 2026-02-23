//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React, { useState, useContext } from "react";
// import { AuthContext } from "@/App";
// import { useDocuments } from "@/model/stores/useRMSStore";
import { useTranslation } from "react-i18next";

//------------------------------------------------------------------
//Style
//------------------------------------------------------------------
const _s = {
  //....
};

//------------------------------------------------------------------
//Records
//------------------------------------------------------------------
export default function Documents() {
  const { t } = useTranslation();
  const _t = (term, options) => t(`documents.${term}`, options);

  //Permissions
  //const { canDoOperation } = useContext(AuthContext);

  //State
  //const [state, setState] = useState(null);

  //Data
  // const { data: documents, isLoading: documentsLoading, error: documentsError } =
  //   useDocuments("Documents", options );

  //View
  return (
    <div className={_s.container}>
      {/* <DocumentsHeader /> */}
      {/* View-Content */}
      <h1>Documents : TODO</h1>
    </div>
  );
}
//------------------------------------------------------------------