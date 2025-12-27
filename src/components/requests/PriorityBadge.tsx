import { Badge } from '../common/badge';
import type { Priority } from '../../types/request';
import { ArrowDown, ArrowRight, ArrowUp, AlertTriangle } from 'lucide-react';

interface PriorityBadgeProps {
  priority: Priority;
}

const priorityConfig: Record<Priority, { label: string; icon: typeof ArrowDown; variant: any }> = {
  low: { label: 'Thấp', icon: ArrowDown, variant: 'secondary' },
  medium: { label: 'Trung bình', icon: ArrowRight, variant: 'info' },
  high: { label: 'Cao', icon: ArrowUp, variant: 'warning' },
  urgent: { label: 'Khẩn cấp', icon: AlertTriangle, variant: 'destructive' },
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const config = priorityConfig[priority];
  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className="gap-1.5 py-1">
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}
