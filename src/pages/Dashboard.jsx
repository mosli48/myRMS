//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/lib/utils';
import { Plus } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useEntities } from "@/model/stores/useRMSStore";
import { AuthContext } from "@/App";
import { useTranslation } from "react-i18next";
import { AsyncSection  as DashboardSection } from "@/components/shared/ErrorBoundary";
import { DASHBOARD_CONFIG } from '@/config/DASHBOARD_CONFIG';
import { toast } from "sonner";

//------------------------------------------------------------------
//Style
//------------------------------------------------------------------
const _s = {
  wrapper: "space-y-8",
  header: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
  title: "text-2xl font-bold text-slate-900",
  subtitle: "text-slate-500 mt-1",
  createButton: "bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20",
  statsGrid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
  chartsGrid: "grid grid-cols-1 lg:grid-cols-1 gap-6",
  bottomGrid: "grid grid-cols-1 lg:grid-cols-3 gap-6",
};

//------------------------------------------------------------------
//Dashboard Header
//------------------------------------------------------------------
const DhbHeader = ({ canCreate, name, _t }) => (
  <div className={_s.header}>
    <div >
      <h1 className={_s.title}>{_t('welcome_back', { name })}</h1>
      <p className={_s.subtitle}>{_t('welcome_desc')}</p>
    </div>

    {canCreate && (
      <Link to={createPageUrl("RecordCreate")}>
        <Button className={_s.createButton}>
          <Plus className="h-4 w-4 mr-2" /> New Record
        </Button>
      </Link>
    )}
  </div>
);

//------------------------------------------------------------------
//Dashboard
//------------------------------------------------------------------
export default function Dashboard() {
  //
  const { t } = useTranslation();
  const _t = (term, options) => t(`dashboard.${term}`, options);
  
  //User & Pernmission
  const { user, canCreate } = useContext(AuthContext);
  const name = user?.full_name?.split(" ")[0] || "User";

  //Configuration
  const entitiesData = {};
  DASHBOARD_CONFIG.forEach(row => {
    row.blocks.forEach(block => {
      if (!entitiesData[block.entity]) {
        entitiesData[block.entity] = useEntities(block.entity);
      }
    });
  });

  //View
  return (
    <div className={_s.wrapper}>
      <DhbHeader {...{ canCreate, name, _t }} />

      {DASHBOARD_CONFIG.map((row, rowIdx) => (
        <div key={rowIdx} className={_s[row.wrapperClass]}>
          {row.blocks.map((block, blockIdx) => {
            const { data, isLoading, error } = entitiesData[block.entity];
            const Component = block.component;
            const Fallback = block.fallback;

            return (
              <DashboardSection
                key={blockIdx}
                loading={isLoading}
                error={error}
                errorMessage={_t(`failed_to_load_${block.entity}`)}
                fallback={<Fallback />}
              >
                <Component {...block.props(data)} />
              </DashboardSection>
            );
          })}
        </div>
      ))}
    </div>
  );
}
//------------------------------------------------------------------