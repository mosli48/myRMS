//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React, { useState, useContext } from "react";
// import { AuthContext } from "@/App";
// import { useWorkflow } from "@/model/stores/useRMSStore";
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
export default function Workflow() {
  const { t } = useTranslation();
  const _t = (term, options) => t(`workflow.${term}`, options);

  //Permissions
  //const { canDoOperation } = useContext(AuthContext);

  //State
  //const [state, setState] = useState(null);

  //Data
  // const { data: workflow, isLoading: WorkflowLoading, error: WorkflowError } =
  //   useWorkflow("Workflow", options );

  //View
  return (
    <div className={_s.container}>
      {/* <WorkflowHeader /> */}
      {/* View-Content */}
      <h1>Workflow : TODO</h1>
    </div>
  );
}
//------------------------------------------------------------------