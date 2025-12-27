import { StatsCard } from '../components/dashboard/StatsCard';
import { StatusChart } from '../components/dashboard/StatusChart';
import { DepartmentChart } from '../components/dashboard/DepartmentChart';
import { RecentRequests } from '../components/requests/RecentRequests';
import { overallStats } from '../data/mockData';
import { useRequestContext } from '../context/RequestContext';
import { FileText, Clock, Loader2, CheckCircle2 } from 'lucide-react';
import { MainLayout } from '../components/layout/MainLayout';
import { useTranslation } from 'react-i18next';

const Dashboard = () => {
  const { requests } = useRequestContext();
  const { t } = useTranslation();

  return (
    <MainLayout
      title={t("sidebar.navigation.dashboard")}
      subtitle={t("dashboard.subtitle")}
    >
      <div className="space-y-6">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title={t("dashboard.stats.total")}
            value={overallStats.total}
            icon={FileText}
            trend={{ value: 12, isPositive: true }}
            variant="primary"
          />
          <StatsCard
            title={t("dashboard.stats.inProgress")}
            value={overallStats.inProgress}
            icon={Loader2}
            variant="warning"
          />
          <StatsCard
            title={t("dashboard.stats.waiting")}
            value={overallStats.waiting}
            icon={Clock}
            variant="info"
          />
          <StatsCard
            title={t("dashboard.stats.completed")}
            value={overallStats.completed}
            icon={CheckCircle2}
            trend={{ value: 8, isPositive: true }}
            variant="success"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 rounded-xl border border-border bg-card p-5">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              {t("dashboard.charts.status")}
            </h3>
            <StatusChart data={overallStats} />
          </div>

          <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              {t("dashboard.charts.department")}
            </h3>
            <DepartmentChart />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <RecentRequests requests={requests} />
        </div>
      </div>
    </MainLayout>
  );
};

export default Dashboard;
