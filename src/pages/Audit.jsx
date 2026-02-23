//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React, { useState, useContext } from "react";
// import { AuthContext } from "@/App";
// import { useEntities } from "@/model/stores/useRMSStore";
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
export default function Audit() {
  const { t } = useTranslation();
  const _t = (term, options) => t(`audit.${term}`, options);

  //Permissions
  //const { canDoOperation } = useContext(AuthContext);

  //State
  //const [state, setState] = useState(null);

  //Data
  // const { data: audit, isLoading: auditLoading, error: auditError } =
  //   useEntities("audit", options );

  //View
  return (
    <div className={_s.container}>
      {/* <AuditHeader /> */}
      {/* View-Content */}
      <h1>Audit : TODO</h1>
    </div>
  );
}
//------------------------------------------------------------------