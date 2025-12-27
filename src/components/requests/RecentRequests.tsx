import { Link } from 'react-router-dom';
import type { WorkRequest } from '../../types/request';
import { StatusBadge } from './StatusBadge';
import { TypeBadge } from './TypeBadge';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import { ArrowRight } from 'lucide-react';
import { Button } from '../common/button';
import { useTranslation } from 'react-i18next';

interface RecentRequestsProps {
  requests: WorkRequest[];
}

export function RecentRequests({ requests }: RecentRequestsProps) {
  const { t } = useTranslation();

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between p-5 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">{t("requests.recentRequests")}</h3>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/requests" className="gap-1.5">
            {t("requests.viewAll")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="divide-y divide-border">
        {requests.slice(0, 5).map((request, index) => (
          <Link
            key={request.id}
            to={`/requests/${request.id}`}
            className="flex items-center justify-between p-4 hover:bg-accent/50 transition-colors"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium text-muted-foreground">
                  {request.id}
                </span>
                <TypeBadge type={request.type} />
              </div>
              <p className="text-sm font-medium text-foreground truncate">
                {request.title}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {request.requester.name} • {formatDistanceToNow(request.createdAt, { addSuffix: true, locale: vi })}
              </p>
            </div>
            <StatusBadge status={request.status} />
          </Link>
        ))}
      </div>
    </div>
  );
}
