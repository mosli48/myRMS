//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import { cn } from '@/lib/utils';
import { Button } from "@/components/ui/button";
import { Bell, AlertTriangle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";


//------------------------------------------------------------------
//Notification
//------------------------------------------------------------------
export default function Notifications({ notifications }) {
  return (
    <DropdownMenu  >
      <DropdownMenuTrigger asChild>

        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5 text-slate-600" />
          {notifications?.length > 0 &&
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              {notifications.length}
            </span>
          }
        </Button>

      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <div className="p-3 border-b">
          <h3 className="font-semibold">Notifications</h3>
        </div>
        {notifications?.length === 0 ?
          <div className="p-4 text-center text-slate-500 text-sm">
            No new notifications
          </div> :

          notifications && notifications.slice(0, 5).map((notif) =>
            <DropdownMenuItem key={notif.id} className="flex items-start gap-3 p-3">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                notif.type === 'Warning' ? 'bg-amber-100' :
                  notif.type === 'Alert' ? 'bg-red-100' : 'bg-blue-100'
              )}>
                {notif.type === 'Warning' ?
                  <AlertTriangle className="h-4 w-4 text-amber-600" /> :

                  <Bell className="h-4 w-4 text-blue-600" />
                }
              </div>
              <div  >
                <p className="text-sm font-medium">{notif.title}</p>
                <p className="text-xs text-slate-500">{notif.message}</p>
              </div>
            </DropdownMenuItem>
          )
        }
      </DropdownMenuContent>
    </DropdownMenu>)
}
//------------------------------------------------------------------
//
//------------------------------------------------------------------            