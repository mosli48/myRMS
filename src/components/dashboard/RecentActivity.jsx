//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React from 'react';
import { format } from 'date-fns';
import { ActionIcons } from "@/config/settings"

//------------------------------------------------------------------
//Styles
//------------------------------------------------------------------
const _s = {
  separator: "border-t border-grey my-0 mb-3 p-0",
  empty: {
    wrapper: "bg-white rounded-2xl border border-slate-100 p-6",
    h3: "text-lg font-semibold text-slate-900 mb-4",
    p: "text-slate-500 text-sm text-center py-8"
  },

  container: {
    backgroundColor: "#ffffff",
    borderRadius: "1rem",
    border: "1px solid gray",
    padding: "1.5rem",
  },
  title: {
    fontSize: "1.125rem",
    fontWeight: 600,
    color: "#0f172a",
    marginBottom: "1rem",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  row: {
    display: "flex",
    alignItems: "flex-start",
    gap: "0.75rem",
  },
  iconBox: {
    width: "2.25rem",
    height: "2.25rem",
    borderRadius: "0.5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  text: {
    fontSize: "0.875rem",
    color: "#0f172a",
  },
  bold: {
    fontWeight: 500,
  },
  date: {
    fontSize: "0.75rem",
    color: "#64748b",
    marginTop: "0.125rem",
  },
};

//------------------------------------------------------------------
//Cmp: RecentActivity
//------------------------------------------------------------------
export default function RecentActivity({ logs }) {
  if (!logs || logs.length === 0) {
    return (
      <div className={_s.empty.wrapper}>
        <h3 className={_s.empty.h3}>Recent Activity</h3>
        <p className={_s.empty.p}>No recent activity</p>
      </div>);
  }

  //view
  return (
    <div style={_s.container}>
      <h3 style={_s.title}>Recent Activity</h3>
      <div className={_s.separator} style={{ borderColor: "gray" }} />

      <div style={_s.list}>
        {logs.map((log, index) => {
          const actionConfig = ActionIcons[log.action] || ActionIcons["Viewed"];
          const Icon = actionConfig.icon;

          return (
            <div key={index} style={_s.row}>
              <div
                style={{ ..._s.iconBox }}
                className={actionConfig.color}
              >
                <Icon style={{ width: "1rem", height: "1rem" }} />
              </div>

              <div style={_s.content}>
                <p style={_s.text}>
                  <span style={_s.bold}>
                    {log.user_name || log.user_email}
                  </span>{" "}
                  {log.action.toLowerCase()}{" "}
                  <span style={_s.bold}>
                    {log.record_title || "a record"}
                  </span>
                </p>

                <p style={_s.date}>
                  {format(new Date(log.timestamp), "MMM d, yyyy • h:mm a")}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
//------------------------------------------------------------------
