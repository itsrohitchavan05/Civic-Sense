import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { IssueStatus } from '@/lib/types';

interface IssueStatusBadgeProps {
  status: IssueStatus;
}

export function IssueStatusBadge({ status }: IssueStatusBadgeProps) {
  const statusColors = {
    Reported: 'bg-yellow-500/80 text-yellow-950',
    'In Progress': 'bg-blue-500/80 text-blue-950',
    Resolved: 'bg-green-600/80 text-green-50',
  };

  return (
    <Badge className={cn('whitespace-nowrap', statusColors[status])}>{status}</Badge>
  );
}
