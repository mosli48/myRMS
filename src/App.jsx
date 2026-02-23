//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import './App.css'
import { useState, createContext } from "react"
import { pagesConfig } from '@/pages.config'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import PageNotFound from './lib/PageNotFound';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

//------------------------------------------------------------------
//Consts
//------------------------------------------------------------------
const queryClient = new QueryClient()

//
const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;
const ROLE_CREATORS = ['Admin', 'Records Manager', 'Staff']


//------------------------------------------------------------------
//Authtication Context & Provider
//------------------------------------------------------------------
//AuthContext
export const AuthContext = createContext();

//AuthProvider
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  //admin | manager | auditor
  const checkRole = (role) => {
    //Roles
    const userRole = user?.role || 'Viewer';
    const isAdmin = userRole === 'Admin';
    const isRecordsManager = userRole === 'Records Manager' || isAdmin;
    const isAuditor = userRole === 'Auditor' || isAdmin;

    if (role === "admin") return true //isAdmin
    if (role === "manager") return isRecordsManager
    if (role === "auditor") return isAuditor
    return false
  }

  //User.Permissions RBAC TODO
  //canRead

  //canCreate
  const canCreate = (role) => {
    const canCreate = user && ROLE_CREATORS.includes(user.role);
  }

  //canEdit

  //canDelete

  //const login = (userData) => setUser(userData); , login, logout
  //const logout = () => setUser(null);

  //
  return (
    <AuthContext.Provider value={{
      user,
      setUser,
      checkRole,
      canCreate
    }}>
      {children}
    </AuthContext.Provider>
  );
}


//------------------------------------------------------------------
//LayoutWrapper
//------------------------------------------------------------------
const LayoutWrapper = ({ children, currentPageName }) =>
  Layout ?
    <Layout currentPageName={currentPageName}>
      {children}
    </Layout>
    :
    <>{children}</>;

//------------------------------------------------------------------
//App
//------------------------------------------------------------------
function App() {

  return (<>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={
              <LayoutWrapper currentPageName={mainPageKey}>
                <MainPage />
              </LayoutWrapper>
            } />
            {Object.entries(Pages).map(([path, Page]) => (
              <Route
                key={path}
                path={`/${path}`}
                element={
                  <LayoutWrapper currentPageName={path}>
                    <Page />
                  </LayoutWrapper>
                }
              />
            ))}
            {/* <Route path="*" element={<PageNotFound />} /> */}
          </Routes>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  </>)
}

//------------------------------------------------------------------
//Exports
//------------------------------------------------------------------
export default App
//------------------------------------------------------------------
