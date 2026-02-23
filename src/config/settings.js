//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import { FileText, Eye, Download, Edit2, Trash2, CheckCircle, AlertTriangle } from 'lucide-react';
import { Briefcase, Target, Clock, TrendingUp } from "lucide-react";

//------------------------------------------------------------------
//Consts
//------------------------------------------------------------------
export const COLORS = ['#1e293b', '#475569', '#64748b', '#94a3b8', 
    '#cbd5e1', '#e2e8f0', '#f1f5f9', '#f8fafc'];

//------------------------------------------------------------------
//Colors
//------------------------------------------------------------------
export const STATUS_COLORS = {
  'Draft': '#94a3b8',
  'Active': '#22c55e',
  'Archived': '#3b82f6',
  'Pending Disposal': '#f59e0b',
  'Disposed': '#ef4444',
  'Legal Hold': '#8b5cf6'
};


//------------------------------------------------------------------
//Icons 1
//------------------------------------------------------------------
export const ActionIcons = {
  'Created': { icon: FileText, color: 'bg-emerald-100 text-emerald-600' },
  'Updated': { icon: Edit2, color: 'bg-blue-100 text-blue-600' },
  'Viewed': { icon: Eye, color: 'bg-slate-100 text-slate-600' },
  'Downloaded': { icon: Download, color: 'bg-purple-100 text-purple-600' },
  'Deleted': { icon: Trash2, color: 'bg-red-100 text-red-600' },
  'Status Changed': { icon: CheckCircle, color: 'bg-amber-100 text-amber-600' },
  'Checked Out': { icon: AlertTriangle, color: 'bg-orange-100 text-orange-600' },
  'Checked In': { icon: CheckCircle, color: 'bg-green-100 text-green-600' }
};


//
export const StatsCardsInfo00 = stats => [
  {
    title: "Total Records",
    name: "total_records",
    icon: Briefcase,
    color: "blue"

  },
  {
    title: "Active Records",
    name: "active_records",
    icon: Target,
    color: "green"

  },
  {
    title: "Archived",
    name: "archived_records",
    icon: Clock,
    color: "slate"
  },
  {
    title: "Expiring Soon",
    name: "expiring_soon",
    icon: TrendingUp,
    color: "amber"
  },
];

//------------------------------------------------------------------
//Cards Data
//------------------------------------------------------------------
export const StatsCardsInfo = [
  {
    title: "Total Records",
    subtitle: "All records in DB",
    name: "total_records",
    icon: Briefcase,
    color: "blue"

  },
  {
    title: "Active Records",
    name: "active_records",
    subtitle: "All active records in DB",
    icon: Target,
    color: "green"

  },
  {
    title: "Archived",
    name: "archived_records",
    subtitle: "All archived records in DB",
    icon: Clock,
    color: "slate"
  },
  {
    title: "Expiring Soon",
    name: "expiring_soon",
    subtitle: "All exipring records in DB",
    icon: TrendingUp,
    color: "amber"
  },
];
