//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import Dashboard from "/src/pages/Dashboard.jsx";
import Records from "/src/pages/Records.jsx";
import RecordCreate from "/src/pages/RecordCreate.jsx";
import RecordDetail from "/src/pages/RecordDetail.jsx";

import Operations from "/src/pages/Operations.jsx";
import Entities from "/src/pages/Entities.jsx";

import Domain from "/src/pages/Domain.jsx";
import Workflow from "/src/pages/Workflow.jsx";
import Documents from "/src/pages/Documents.jsx";

import Accounts from "/src/pages/Accounts.jsx";
import Security from "/src/pages/Security.jsx";
import Audit from "/src/pages/Audit.jsx";
import Preferences from "/src/pages/Preferences.jsx";
import Profile from "/src/pages/Profile.jsx";

//Layout
import __Layout from "/src/Layout.jsx";


//------------------------------------------------------------------
//Pages
//------------------------------------------------------------------
export const PAGES = {
  "Dashboard": Dashboard,
  "Records": Records,
  "RecordCreate": RecordCreate,
  "RecordDetail": RecordDetail,

  'Operations': Operations,
  'Entities': Entities,
  
  'Domain': Domain,
  'Workflow': Workflow,
  'Documents': Documents,


  'Accounts': Accounts,
  'Security': Security,
  'Audit': Audit,
  'Preferences': Preferences,
  'Profile': Profile
};

//------------------------------------------------------------------
//Pages Config
//------------------------------------------------------------------
export const pagesConfig = {
  mainPage: "Dashboard",
  Pages: PAGES,
  Layout: __Layout
};
//------------------------------------------------------------------
