//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React from 'react';
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
//import { Briefcase, Target, Clock, TrendingUp } from "lucide-react";
import { StatsCardsInfo } from "@/config/settings"

//------------------------------------------------------------------
//Cards Data
//------------------------------------------------------------------
// const statsCards1 = stats => [
//   {
//     title: "Total Records",
//     subtitle: "All records in DB",
//     value: stats.total_records,
//     icon: Briefcase,
//     color: "blue"

//   },
//   {
//     title: "Active Records",
//     value: stats.active_records,
//     subtitle: "All active records in DB",
//     icon: Target,
//     color: "green"

//   },
//   {
//     title: "Archived",
//     value: stats.archived_records,
//     subtitle: "All archived records in DB",
//     icon: Clock,
//     color: "slate"
//   },
//   {
//     title: "Expiring Soon",
//     value: stats.expiring_soon,
//     subtitle: "All exipring records in DB",
//     icon: TrendingUp,
//     color: stats.expiring_soon > 0 ? "amber" : "slate"
//   },
// ];

//
const statsCards = stats => StatsCardsInfo.map(
  card => ({
    ...card ,
    value: stats[card.name]
  })
)

//------------------------------------------------------------------
//Style
//------------------------------------------------------------------
const _s = {
  card: {
    borderColor: "gray",
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    backdropFilter: "blur(0.5rem)",
  },
  cardContent: {
    padding: "1.5rem",
  },
  row: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  textBlock: {},
  title: {
    fontSize: "0.875rem",
    fontWeight: 500,
    color: "#64748b",
  },
  value: {
    fontSize: "2.275rem",  //1.875rem
    fontWeight: 800,
    color: "#0f172a",
    marginTop: "0.25rem",
  },
  subtitle: {
    fontSize: "0.675rem",
    color: "blue", //"#64748b",
    marginTop: "0.25rem",
  },
  trend: {
    fontSize: "0.875rem",
    fontWeight: 500,
    marginTop: "0.5rem",
  },
  iconWrapper: {
    padding: "0.75rem",
    borderRadius: "0.75rem",
    backgroundColor: "#eef2ff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: "2.5rem",
    height: "2.5rem",
    color: "#4f46e5",
  },
};

//------------------------------------------------------------------
//
//------------------------------------------------------------------
export default function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  cardClassName,
}) {
  return (
    <Card
      className={cn("border-slate-200/60", cardClassName)}
      style={_s.card}
    >
      <CardContent style={_s.cardContent}>
        <div style={_s.row}>
          <div style={_s.textBlock}>
            <p style={_s.title}>{title}</p>
            {subtitle && <p style={_s.subtitle}>{subtitle}</p>}
            {trend !== undefined && (
              <p
                style={{
                  ..._s.trend,
                  color:
                    trend > 0
                      ? "#16a34a"
                      : trend < 0
                        ? "#dc2626"
                        : "#64748b",
                }}
              >
                {trend > 0 ? "+" : ""}
                {trend}% from last month
              </p>
              
            )}
            <p style={_s.value}>{value}</p>
          </div>

          {Icon && (
            <div style={_s.iconWrapper}>
              <Icon style={_s.icon} />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

//------------------------------------------------------------------
//Cmp: StatsCards
//------------------------------------------------------------------
export function StatsCards({ stats }) {
  const { t, i18n } = useTranslation();
  const _t = term => term

  //
  return (
    <>
      {statsCards(stats).map(({ title, subtitle, value, icon }) => (
        <StatsCard
          key={_t(title)}
          title={_t(title)}
          subtitle={_t(subtitle)}
          value={value}
          icon={icon}
        />
      ))}
    </>
  )
}
//------------------------------------------------------------------
