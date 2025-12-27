import { Badge } from '../common/badge';
import type { RequestType } from '../../types/request';
import { Bug, HelpCircle, Lightbulb, Rocket } from 'lucide-react';

interface TypeBadgeProps {
  type: RequestType;
}

const typeConfig: Record<RequestType, { label: string; icon: typeof Bug; variant: any }> = {
  bug: { label: 'Bug', icon: Bug, variant: 'destructive' },
  support: { label: 'Hỗ trợ', icon: HelpCircle, variant: 'secondary' },
  improvement: { label: 'Cải tiến', icon: Lightbulb, variant: 'info' },
  deployment: { label: 'Triển khai', icon: Rocket, variant: 'success' },
};

export function TypeBadge({ type }: TypeBadgeProps) {
  const config = typeConfig[type];
  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className="gap-1.5 py-1">
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}
