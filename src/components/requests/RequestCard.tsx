import { Link } from 'react-router-dom';
import type { WorkRequest } from '../../types/request';
import { StatusBadge } from './StatusBadge';
import { TypeBadge } from './TypeBadge';
import { PriorityBadge } from './PriorityBadge';
import { Calendar, MessageSquare, User } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';

interface RequestCardProps {
  request: WorkRequest;
}

export function RequestCard({ request }: RequestCardProps) {
  return (
    <Link 
      to={`/requests/${request.id}`}
      className="block rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:shadow-medium hover:border-primary/20 animate-slide-up"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-muted-foreground">
              {request.id}
            </span>
            <TypeBadge type={request.type} />
            <PriorityBadge priority={request.priority} />
          </div>
          
          <h3 className="text-base font-semibold text-foreground mb-2 truncate">
            {request.title}
          </h3>
          
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {request.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" />
              <span>{request.requester.name}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              <span>
                {formatDistanceToNow(request.createdAt, { addSuffix: true, locale: vi })}
              </span>
            </div>
            {request.comments.length > 0 && (
              <div className="flex items-center gap-1.5">
                <MessageSquare className="h-3.5 w-3.5" />
                <span>{request.comments.length}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <StatusBadge status={request.status} />
          {request.assignee && (
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                {request.assignee.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
