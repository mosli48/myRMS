//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/lib/utils';
import { MoreVertical, Eye, Edit2, Archive, Trash2, Lock } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger } from
"@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { format, isValid } from "date-fns";

//------------------------------------------------------------------
//
//------------------------------------------------------------------
//
const STATUS_STYLES = {
  'Draft': 'bg-slate-100 text-slate-700 border-slate-200',
  'Active': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Archived': 'bg-blue-50 text-blue-700 border-blue-200',
  'Pending Disposal': 'bg-amber-50 text-amber-700 border-amber-200',
  'Disposed': 'bg-red-50 text-red-700 border-red-200',
  'Legal Hold': 'bg-purple-50 text-purple-700 border-purple-200'
};

const CONFIDENTIALITY_STYLES = {
  'Public': 'bg-emerald-50 text-emerald-700',
  'Internal': 'bg-blue-50 text-blue-700',
  'Confidential': 'bg-amber-50 text-amber-700',
  'Restricted': 'bg-red-50 text-red-700'
};

//------------------------------------------------------------------
//
//------------------------------------------------------------------
const Actions2 = ({ canDoAction, withSeparator, Wrappor, onClick }) =>(
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" size="icon" 
        className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
        <MoreVertical className="h-4 w-4" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">

    { canDoAction &&
    <>
      { withSeparator && <DropdownMenuSeparator /> }
      <DropdownMenuItem { ...( onClick ? {} : { asChild }) }>
        <Wrappor>
          <Eye className="h-4 w-4 mr-2" /> View Details
        </Wrappor>
      </DropdownMenuItem>
    </>
    }

    </DropdownMenuContent>
  </DropdownMenu>
)

//------------------------------------------------------------------
//
//------------------------------------------------------------------
//Actions
const Actions = ({ permissions, args }) => {
  const { canEdit, canDelete} = permissions
  const { id, status, onStatusChange, onDelete } = args
  
  //
  return (
          <DropdownMenu >
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">

              <DropdownMenuItem asChild>
                <Link to={createPageUrl('RecordDetail') + `?id=${id}`} className="flex items-center">
                  <Eye className="h-4 w-4 mr-2" /> View Details
                </Link>
              </DropdownMenuItem>

              {canEdit &&
              <DropdownMenuItem asChild>
                  {/* <Link to={createPageUrl('RecordEdit') + `?id=${id}`} className="flex items-center"> */}
                  <Link to={createPageUrl('RecordCreate') + `?id=${id}`} className="flex items-center">
                    <Edit2 className="h-4 w-4 mr-2" /> Edit
                  </Link>
                </DropdownMenuItem>
              }
              
              {canEdit && status === 'Active' &&
              <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => onStatusChange(id, 'Archived')}>
                    <Archive className="h-4 w-4 mr-2" /> Archive
                  </DropdownMenuItem>
                </>
              }

              {canDelete &&
              <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => onDelete(id)} className="text-red-600 focus:text-red-600">
                    <Trash2 className="h-4 w-4 mr-2" /> Delete
                  </DropdownMenuItem>
                </>
              }

            </DropdownMenuContent>
          </DropdownMenu>
  )
}


//------------------------------------------------------------------
//Cmp: 
//------------------------------------------------------------------
//RecordCard
export default function RecordCard({ record, onStatusChange, onDelete, userRole }) {
  //console.log("RC: xxx: ", record.id)
  const canEdit = true //['Admin', 'Records Manager'].includes(userRole);
  const canDelete = true //userRole === 'Admin';

  //
  const date = record?.created_date
    ? new Date(record.created_date)
    : null;

  //
  return (
    <div className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-100/50 transition-all duration-300 group"  style={{ borderColor: "gray" }}>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className={cn("text-xs font-medium border", STATUS_STYLES[record.status])}>
                {record.status}
              </Badge>
              {record.is_checked_out &&
                <Badge variant="outline" className="text-xs bg-orange-50 text-orange-700 border-orange-200">
                  <Lock className="h-3 w-3 mr-1" /> Checked Out
                </Badge>
              }
            </div>
            <Link 
            to={createPageUrl('RecordDetail') + `?id=${record.id}`}
            className="text-base font-semibold text-slate-900 hover:text-slate-700 transition-colors line-clamp-1">

              {record.title}
            </Link>
            <p className="text-sm text-slate-500 mt-1 line-clamp-2">{record.description || 'No description'}</p>
          </div>

          <Actions 
            permissions={{ canEdit, canDelete }} 
            args={{ id: record.id, status: record.status, onStatusChange, onDelete }} />

        </div>

        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-100">
          <Badge variant="secondary" className="text-xs bg-slate-100 text-slate-600">
            {record.department}
          </Badge>
          <Badge variant="secondary" className="text-xs bg-slate-100 text-slate-600">
            {record.category}
          </Badge>
          <Badge variant="secondary" className={cn("text-xs", CONFIDENTIALITY_STYLES[record.confidentiality])}>
            {record.confidentiality}
          </Badge>
        </div>

        <div className="flex items-center justify-between mt-4 text-xs text-slate-500">
          <span >ID: {record.record_number || record.id.slice(0, 8)}</span>
          <span >{
          //format(new Date(record.created_date), 'MMM d, yyyy')
          date && isValid(date) ? format(date, "MMM d, yyyy") : "—" }</span>
        </div>
      </div>
    </div>);
}
//------------------------------------------------------------------