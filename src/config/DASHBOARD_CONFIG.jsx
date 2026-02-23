//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import { lazy } from 'react';
import {  StatsCardSuspense, 
          RecentActivitySuspense, 
          ExpiringRecordsSuspense, 
          StatusChartSuspense,
          DepartmentChartSuspense, } from '@/components/shared/Suspenses'
import { StatsCards } from '@/components/dashboard/StatsCard';

//------------------------------------------------------------------
//Lazy
//------------------------------------------------------------------
const RecentActivity  = lazy(() => import("@/components/dashboard/RecentActivity"));
const ExpiringRecords = lazy(() => import("@/components/dashboard/ExpiringRecords"));
const DepartmentChart = lazy(() => import("@/components/dashboard/DepartmentChart"));
const StatusChart     = lazy(() => import("@/components/dashboard/StatusChart"));

//------------------------------------------------------------------
//DASHBOARD_CONFIG
//------------------------------------------------------------------
export const DASHBOARD_CONFIG = [
  {
    wrapperClass: "statsGrid",
    blocks: [
      {
        entity: "stats",
        component: StatsCards,
        fallback: StatsCardSuspense,
        props: data => ({ stats: data })
      }
    ]
  },
  {
    wrapperClass: "bottomGrid",
    blocks: [
      {
        entity: "recent_activity",
        component: RecentActivity,
        fallback: RecentActivitySuspense,
        props: data => ({ logs: data })
      },
      {
        entity: "expiring_records",
        component: ExpiringRecords,
        fallback: ExpiringRecordsSuspense,
        props: data => ({ expiring_records: data })
      },
      {
        entity: "status_counts",
        component: StatusChart,
        fallback: StatusChartSuspense,
        props: data => ({ status_counts: data })
      }
    ]
  },
  {
    wrapperClass: "chartsGrid",
    blocks: [
      {
        entity: "department_counts",
        component: DepartmentChart,
        fallback: DepartmentChartSuspense,
        props: data => ({ department_counts: data })
      }
      // ,
      // {
      //   entity: "status_counts",
      //   component: StatusChart,
      //   fallback: StatusChartSuspense,
      //   props: data => ({ status_counts: data })
      // }
    ]
  }  
];
//------------------------------------------------------------------
//
//------------------------------------------------------------------