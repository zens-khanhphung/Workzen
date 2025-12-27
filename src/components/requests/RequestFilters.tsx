import { Button } from '../common/button';
import { departments } from '../../data/mockData';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../common/select';
import { Filter, X } from 'lucide-react';
import type { Priority, RequestStatus, RequestType } from '../../types/request';
import { useTranslation } from 'react-i18next';

interface RequestFiltersProps {
  status: RequestStatus | 'all';
  type: RequestType | 'all';
  priority: Priority | 'all';
  department: string | 'all';
  onStatusChange: (status: RequestStatus | 'all') => void;
  onTypeChange: (type: RequestType | 'all') => void;
  onPriorityChange: (priority: Priority | 'all') => void;
  onDepartmentChange: (department: string | 'all') => void;
  onClearFilters: () => void;
}

export function RequestFilters({
  status,
  type,
  priority,
  department,
  onStatusChange,
  onTypeChange,
  onPriorityChange,
  onDepartmentChange,
  onClearFilters,
}: RequestFiltersProps) {
  const hasFilters = status !== 'all' || type !== 'all' || priority !== 'all' || department !== 'all';
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap items-center gap-3 p-4 rounded-xl bg-card border border-border">
      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
        <Filter className="h-4 w-4" />
        {t("sidebar.filters")}
      </div>

      <Select value={status} onValueChange={(v) => onStatusChange(v as RequestStatus | 'all')}>
        <SelectTrigger className="w-[160px] bg-background">
          <SelectValue placeholder={t("sidebar.status")} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{t("sidebar.status")}</SelectItem>
          <SelectItem value="received">{t("sidebar.received")}</SelectItem>
          <SelectItem value="in-progress">{t("sidebar.inProgress")}</SelectItem>
          <SelectItem value="waiting">{t("sidebar.waiting")}</SelectItem>
          <SelectItem value="completed">{t("sidebar.completed")}</SelectItem>
        </SelectContent>
      </Select>

      <Select value={type} onValueChange={(v) => onTypeChange(v as RequestType | 'all')}>
        <SelectTrigger className="w-[150px] bg-background">
          <SelectValue placeholder={t("sidebar.type")} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{t("sidebar.type")}</SelectItem>
          <SelectItem value="bug">{t("sidebar.bug")}</SelectItem>
          <SelectItem value="support">{t("sidebar.support")}</SelectItem>
          <SelectItem value="improvement">{t("sidebar.improvement")}</SelectItem>
          <SelectItem value="deployment">{t("sidebar.deployment")}</SelectItem>
        </SelectContent>
      </Select>

      <Select value={priority} onValueChange={(v) => onPriorityChange(v as Priority | 'all')}>
        <SelectTrigger className="w-[150px] bg-background">
          <SelectValue placeholder={t("sidebar.priority")} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{t("sidebar.priority")}</SelectItem>
          <SelectItem value="urgent">{t("sidebar.urgent")}</SelectItem>
          <SelectItem value="high">{t("sidebar.high")}</SelectItem>
          <SelectItem value="medium">{t("sidebar.medium")}</SelectItem>
          <SelectItem value="low">{t("sidebar.low")}</SelectItem>
        </SelectContent>
      </Select>

      <Select value={department} onValueChange={onDepartmentChange}>
        <SelectTrigger className="w-[180px] bg-background">
          <SelectValue placeholder={t("sidebar.department")} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{t("sidebar.department")}</SelectItem>
          {departments.map((dept) => (
            <SelectItem key={dept.id} value={dept.id}>
              {dept.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {hasFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearFilters}
          className="gap-1.5 text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
          {t("sidebar.clearFilters")}
        </Button>
      )}
    </div>
  );
}
