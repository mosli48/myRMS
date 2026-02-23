//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React, { useState, useContext } from "react";
// import { AuthContext } from "@/App";
// import { useDomain } from "@/model/stores/useRMSStore";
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
export default function Domain() {
  const { t } = useTranslation();
  const _t = (term, options) => t(`domain.${term}`, options);

  //Permissions
  //const { canDoOperation } = useContext(AuthContext);

  //State
  //const [state, setState] = useState(null);

  //Data
  // const { data: domain, isLoading: domainLoading, error: domainError } =
  //   useDomain("domain", options );

  //View
  return (
    <div className={_s.container}>
      {/* <DomainHeader /> */}
      {/* View-Content */}
      <h1>Domain : TODO</h1>
    </div>
  );
}
//------------------------------------------------------------------