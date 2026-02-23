//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

//
export const cn = (...inputs) => twMerge(clsx(...inputs))

//
export const createPageUrl = (pageName) => '/' + pageName.replace(/ /g, '-');

//getUser
export const getUser = () => {
  try {
    const email = localStorage.getItem("email");
    const name  = localStorage.getItem("name");

    return email ? { full_name: name, email } : null;
  } catch {
    return null;
  }
};

//loadUser
export const loadUser = () => {
      try {
        const email = localStorage.getItem("email");
        const name  = localStorage.getItem("name");
        const userData = email ? {
          full_name: name,
          email: email
        } : null;
        return userData
      } catch (error) {
        console.error("Error loading user:", error);
        return null
      }
  };
    
//handleLogout
export const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    return null
  };

//getInitials
export const getInitials = (name) => {
  if (!name) return 'U';
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
};
