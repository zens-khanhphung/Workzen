import { Badge } from '../common/badge';
import type { RequestStatus } from '../../types/request';
import { Circle, Clock, Loader2, CheckCircle2 } from 'lucide-react';

interface StatusBadgeProps {
  status: RequestStatus;
}

const statusConfig: Record<RequestStatus, { label: string; icon: typeof Circle; variant: any }> = {
  received: { label: 'Đã tiếp nhận', icon: Circle, variant: 'secondary' },
  'in-progress': { label: 'Đang xử lý', icon: Loader2, variant: 'info' },
  waiting: { label: 'Chờ phản hồi', icon: Clock, variant: 'warning' },
  completed: { label: 'Hoàn thành', icon: CheckCircle2, variant: 'success' },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className="gap-1.5 py-1">
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}
