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
export default function Accounts() {
  const { t } = useTranslation();
  const _t = (term, options) => t(`accounts.${term}`, options);

  //Permissions
  //const { canDoOperation } = useContext(AuthContext);

  //State
  //const [state, setState] = useState(null);

  //Data
  // const { data: accounts, isLoading: accountsLoading, error: accountsError } =
  //   useEntities("accounts", options );

  //View
  return (
    <div className={_s.container}>
      {/* <AccountsHeader /> */}
      {/* View-Content */}
      <h1>Accounts : TODO</h1>
    </div>
  );
}
//------------------------------------------------------------------