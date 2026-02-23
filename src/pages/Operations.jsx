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
export default function Operations() {
  const { t } = useTranslation();
  const _t = (term, options) => t(`operations.${term}`, options);

  //Permissions
  //const { canDoOperation } = useContext(AuthContext);

  //State
  //const [state, setState] = useState(null);

  //Data
  // const { data: operations, isLoading: operationsLoading, error: operationsError } =
  //   useEntities("operations", options );

  //View
  return (
    <div className={_s.container}>
      {/* <OperationsHeader /> */}
      {/* View-Content */}
      <h1>Operations : TODO</h1>
    </div>
  );
}
//------------------------------------------------------------------