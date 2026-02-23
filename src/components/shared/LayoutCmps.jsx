//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import { Link } from 'react-router-dom';
import { createPageUrl, cn, getInitials } from '@/lib/utils';
import {
  LayoutDashboard,
  FileText,
  Search,
  Archive,
  Settings,
  Users,
  BarChart3,
  Menu,
  X,
  LogOut,
  ChevronDown,
  FolderOpen,
  Clock,
  Layers,
  Workflow,
  Building2,
  Shield,
  Activity,
  Database,
  ShieldCheck,
  FileSearch,
  FolderArchive
} from
  'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import Notifications from "@/components/shared/Notifications"
import { useTranslation } from "react-i18next";

//------------------------------------------------------------------
//Languages
//------------------------------------------------------------------
const languages = [
  { code: "en", label: "En" },
  { code: "fr", label: "Fr" },
  { code: "ar", label: "Ar" },
];

//------------------------------------------------------------------
//Style
//------------------------------------------------------------------
const _s = {
  languageSwitcherWrapper: "ml-4 flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-lg text-sm font-medium",
  languageButton: "hover:underline",
}

//------------------------------------------------------------------
//Navigations
//------------------------------------------------------------------
const navigation = [
  { name: 'Dashboard', href: 'Dashboard', icon: LayoutDashboard },
  { name: 'Records', href: 'Records', icon: FileText },
  { name: 'Operations', href: 'Operations', icon: Activity },
  { name: 'Entities', href: 'Entities', icon: Database },
];

//domainNavigation
const domainNavigation = [
  { name: 'Domain', href: 'Domain', icon: Building2 },
  { name: 'Workflow', href: 'Workflow', icon: Workflow },
  { name: 'Documents', href: 'Documents', icon: Layers }];


//adminNavigation
const adminNavigation = [
  { name: 'Accounts & roles', href: 'Accounts', icon: Users },
  { name: 'Security', href: 'Security', icon: Shield },
  { name: 'Audit', href: 'Audit', icon: ShieldCheck },
  { name: 'Preferences', href: 'Preferences', icon: Settings }];

//------------------------------------------------------------------
//MobileHeader
//------------------------------------------------------------------
export const MobileHeader = ({ isMobileMenuOpen, setIsMobileMenuOpen }) => {
  return (
    <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 z-50 flex items-center justify-between px-4">
      <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
        {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
          <FolderOpen className="h-5 w-5 text-white" />
        </div>
        <span className="font-semibold text-slate-900">RMS</span>
      </div>
      <div className="w-10" />
    </div>
  )
}

//------------------------------------------------------------------
//SideBar
//------------------------------------------------------------------
export const SideBar = ({ user, isSidebarOpen, isMobileMenuOpen, setIsSidebarOpen, currentPageName, checkRole }) => {
  const { t, i18n } = useTranslation();

  const isAdmin = checkRole("admin")
  const isAuditor = checkRole("auditor")

  return (
    <aside className={cn(
      "fixed top-0 left-0 h-full bg-white border-r border-slate-200 z-40 transition-all duration-300",
      isSidebarOpen ? "w-64" : "w-20",
      isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
    )}>
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
              <FolderArchive className="h-10 w-10 text-black" /> 
            {isSidebarOpen &&
              <div  >
                <h1 className="font-bold text-slate-900">MyRMS</h1>
                <p className="text-xs text-slate-500">Records Management</p>
              </div>
            }
          </div>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="hidden lg:block p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
            <Menu className="h-4 w-4 text-slate-500" />
          </button>
        </div>

        {/* Language Switcher */}
        <div className={_s.languageSwitcherWrapper}>
          {languages
            .filter((lang) => lang.code !== i18n.language)
            .map((lang, idx, arr) => (
              <span key={lang.code} className="flex items-center gap-1">
                <button
                  onClick={() => i18n.changeLanguage(lang.code)}
                  className={_s.languageButton}
                  style={{ border: "1px solid grey", borderRadius: 7.5,  padding: 2.5, margin: 2.5 }}
                >
                  {lang.label}
                </button>
                {idx < arr.length - 1 && <span></span>}
              </span>
            ))}
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <div className="mb-4">
            {isSidebarOpen && <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2 px-3">Main</p>}
            {navigation.map((item) => {
              const isActive = currentPageName === item.href;
              return (
                <Link
                  key={item.name}
                  to={createPageUrl(item.href)}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
                    isActive ?
                      "bg-slate-900 text-white shadow-lg shadow-slate-900/20" :
                      "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  )}>

                  <item.icon className={cn("h-5 w-5 flex-shrink-0", isActive && "text-white")} />
                  {isSidebarOpen && <span className="font-medium">{item.name}</span>}
                </Link>);

            })}
          </div>


        {true &&
            <div className="pt-4 border-t border-slate-100">
              {isSidebarOpen && <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2 px-3">Domain</p>}
              {domainNavigation.map((item) => {
                const isActive = currentPageName === item.href;
                if (item.href === 'UserManagement' && !isAdmin) return null;
                return (
                  <Link
                    key={item.name}
                    to={createPageUrl(item.href)}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
                      isActive ?
                        "bg-slate-900 text-white shadow-lg shadow-slate-900/20" :
                        "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    )}>

                    <item.icon className={cn("h-5 w-5 flex-shrink-0", isActive && "text-white")} />
                    {isSidebarOpen && <span className="font-medium">{item.name}</span>}
                  </Link>);

              })}
            </div>
          }


          {(isAdmin || isAuditor) &&
            <div className="pt-4 border-t border-slate-100">
              {isSidebarOpen && <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2 px-3">Admin</p>}
              {adminNavigation.map((item) => {
                const isActive = currentPageName === item.href;
                if (item.href === 'UserManagement' && !isAdmin) return null;
                return (
                  <Link
                    key={item.name}
                    to={createPageUrl(item.href)}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
                      isActive ?
                        "bg-slate-900 text-white shadow-lg shadow-slate-900/20" :
                        "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    )}>

                    <item.icon className={cn("h-5 w-5 flex-shrink-0", isActive && "text-white")} />
                    {isSidebarOpen && <span className="font-medium">{item.name}</span>}
                  </Link>);

              })}
            </div>
          }
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-slate-100">
          <DropdownMenu  >
            <DropdownMenuTrigger asChild>
              <button className={cn(
                "w-full flex items-center gap-3 p-2 rounded-xl hover:bg-slate-100 transition-colors",
                !isSidebarOpen && "justify-center"
              )}>
                <Avatar className="h-9 w-9 border-2 border-slate-200">
                  <AvatarImage src={user?.avatar_url} />
                  <AvatarFallback className="bg-slate-900 text-white text-sm">
                    {getInitials(user?.full_name)}
                  </AvatarFallback>
                </Avatar>
                {isSidebarOpen &&
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium text-slate-900 truncate">{user?.full_name || 'User'}</p>
                    <p className="text-xs text-slate-500">{user?.role}</p>
                  </div>
                }
                {isSidebarOpen && <ChevronDown className="h-4 w-4 text-slate-400" />}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem asChild>
                <Link to={createPageUrl('Profile')} className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => null}
                className="text-red-600 focus:text-red-600">

                <LogOut className="h-4 w-4 mr-2" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </aside>
  )
}

//------------------------------------------------------------------
//TopBar
//------------------------------------------------------------------
export const TopBar = ({ currentPageName, notifications }) => {
  return (
    <div className="hidden lg:flex h-16 bg-white border-b border-slate-200 items-center justify-between px-8">
      <div><h2 className="text-lg font-semibold text-slate-900">{currentPageName}</h2></div>
      <div className="flex items-center gap-4"><Notifications notifications={notifications} /></div>
    </div>
  )
}
//------------------------------------------------------------------
