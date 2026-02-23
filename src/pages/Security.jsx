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
export default function Security() {
  const { t } = useTranslation();
  const _t = (term, options) => t(`security.${term}`, options);

  //Permissions
  //const { canDoOperation } = useContext(AuthContext);

  //State
  //const [state, setState] = useState(null);

  //Data
  // const { data: security, isLoading: securityLoading, error: securityError } =
  //   useEntities("security", options );

  //View
  return (
    <div className={_s.container}>
      {/* <SecurityHeader /> */}
      {/* View-Content */}
      <h1>Security : TODO</h1>
    </div>
  );
}
//------------------------------------------------------------------