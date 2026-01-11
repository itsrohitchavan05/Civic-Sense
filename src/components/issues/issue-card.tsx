import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { MapPin } from 'lucide-react';
import type { Issue } from '@/lib/types';
import { IssueStatusBadge } from './issue-status-badge';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';

interface IssueCardProps {
  issue: Issue;
  onClick: () => void;
  className?: string;
}

export function IssueCard({ issue, onClick, className }: IssueCardProps) {
  return (
    <Card
      className={cn(
        'w-full cursor-pointer transition-all hover:shadow-md hover:-translate-y-1',
        className
      )}
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
          <CardTitle className="font-headline text-xl font-bold">{issue.title}</CardTitle>
          <IssueStatusBadge status={issue.status} />
        </div>
        <Badge variant="secondary" className="w-fit">{issue.category}</Badge>
      </CardHeader>
      <CardContent>
        <Separator className="my-2" />
        <div className="flex items-center text-muted-foreground text-sm mt-4">
          <MapPin className="w-4 h-4 mr-2" />
          <span>{issue.location}</span>
        </div>
      </CardContent>
    </Card>
  );
}
