//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from "@/App"
import { useEntities } from "@/model/stores/useRMSStore"
import { SideBar, TopBar, MobileHeader } from './components/shared/LayoutCmps';
import { cn } from '@/lib/utils';
import { useTranslation } from "react-i18next";

//------------------------------------------------------------------
//Languages
//------------------------------------------------------------------
const languages = [
  { code: "en", label: "En" },
  { code: "fr", label: "Fr" },
  { code: "ar", label: "Ar" },
];

const _c = {
  appName: "MyRMS",
};

//------------------------------------------------------------------
//Style
//------------------------------------------------------------------
const _s001 = `
        :root {
          --primary: 222.2 47.4% 11.2%;
          --primary-foreground: 210 40% 98%;
          --accent: 210 40% 96.1%;
        }
      `

//------------------------------------------------------------------
//Layout
//------------------------------------------------------------------
export default function Layout({ children, currentPageName }) {
  const { t, i18n } = useTranslation();

  const { setUser, checkRole } = useContext(AuthContext);

  const [ isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [ isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { data: user, isLoading: userLoading, error: userError } = useEntities("user")
  const { data: notifications, isLoading: notificationsLoading, error: notificationsError } = useEntities("notifications")

  //
  let fnotifications = notifications 

  //
  useEffect(() => {
      if (!userLoading){ 
        setUser(user ? user : "User")
        fnotifications = notifications.filter(notif => notif.user_email === user.email)
      }
    //setUser({ name: 'Alice' });
  }, []);

  //i18n
  useEffect(() => {
    const isArabic = i18n.language === "ar";
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);


  //view
  return (
    <div className="min-h-screen bg-slate-50">
      <style  >{_s001}</style>
      
      {/* Mobile-Header + Side-bar  */}
      <MobileHeader {...{ isMobileMenuOpen, setIsMobileMenuOpen }} />
      <SideBar  {...{ user, isSidebarOpen, isMobileMenuOpen, setIsSidebarOpen, currentPageName, checkRole }} />

      {/* Main Content Top-Bar + Main-Content */}
      <main className={cn( "transition-all duration-300 pt-16 lg:pt-0", isSidebarOpen ? "lg:ml-64" : "lg:ml-20")}>
        <TopBar {...{ currentPageName, notifications: fnotifications }}  />
        <div className="p-4 lg:p-8">{children}</div>
      </main>

      {/* Mobile overlay */}
      {isMobileMenuOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setIsMobileMenuOpen(false)} />}
    </div>
  );
}
//------------------------------------------------------------------
