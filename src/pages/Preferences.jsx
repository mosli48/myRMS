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
export default function Preferences() {
  const { t } = useTranslation();
  const _t = (term, options) => t(`preferences.${term}`, options);

  //Permissions
  //const { canDoOperation } = useContext(AuthContext);

  //State
  //const [state, setState] = useState(null);

  //Data
  // const { data: preferences, isLoading: preferencesLoading, error: preferencesError } =
  //   useEntities("preferences", options );

  //View
  return (
    <div className={_s.container}>
      {/* <PreferencesHeader /> */}
      {/* View-Content */}
      <h1>Preferences : TODO</h1>
    </div>
  );
}
//------------------------------------------------------------------