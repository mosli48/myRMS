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
export default function Entities() {
  const { t } = useTranslation();
  const _t = (term, options) => t(`entities.${term}`, options);

  //Permissions
  //const { canDoOperation } = useContext(AuthContext);

  //State
  //const [state, setState] = useState(null);

  //Data
  // const { data: entities, isLoading: entitiesLoading, error: entitiesError } =
  //   useEntities("entities", options );

  //View
  return (
    <div className={_s.container}>
      {/* <EntitiesHeader /> */}
      {/* View-Content */}
      <h1>Entities : TODO</h1>
    </div>
  );
}
//------------------------------------------------------------------