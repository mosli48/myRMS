//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React, { useState, useContext } from "react";
// import { AuthContext } from "@/App";
// import { useProfile } from "@/model/stores/useRMSStore";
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
export default function Profile() {
  const { t } = useTranslation();
  const _t = (term, options) => t(`profile.${term}`, options);

  //Permissions
  //const { canDoOperation } = useContext(AuthContext);

  //State
  //const [state, setState] = useState(null);

  //Data
  // const { data: profile, isLoading: profileLoading, error: profileError } =
  //   useProfile("profile", options );

  //View
  return (
    <div className={_s.container}>
      {/* <ProfileHeader /> */}
      {/* View-Content */}
      <h1>Profile : TODO</h1>
    </div>
  );
}
//------------------------------------------------------------------