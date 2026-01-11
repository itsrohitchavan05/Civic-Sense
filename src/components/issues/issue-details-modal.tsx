import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { MapPin, Tag, Calendar, MessageSquare } from 'lucide-react';
import type { Issue } from '@/lib/types';
import { IssueStatusBadge } from './issue-status-badge';
import { format } from 'date-fns';

interface IssueDetailsModalProps {
  issue: Issue;
  isOpen: boolean;
  onClose: () => void;
}

export function IssueDetailsModal({ issue, isOpen, onClose }: IssueDetailsModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] md:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">{issue.title}</DialogTitle>
          <div className="flex items-center gap-4 pt-2 text-sm text-muted-foreground">
            <IssueStatusBadge status={issue.status} />
          </div>
        </DialogHeader>
        <Separator />
        <div className="grid gap-6 py-4">
          <div className="flex items-start gap-4">
            <MessageSquare className="h-5 w-5 mt-1 text-muted-foreground" />
            <div className="grid gap-1">
              <p className="font-semibold">Description</p>
              <p className="text-muted-foreground">{issue.description}</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Tag className="h-5 w-5 mt-1 text-muted-foreground" />
            <div className="grid gap-1">
              <p className="font-semibold">Category</p>
              <p className="text-muted-foreground">{issue.category}</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <MapPin className="h-5 w-5 mt-1 text-muted-foreground" />
            <div className="grid gap-1">
              <p className="font-semibold">Location</p>
              <p className="text-muted-foreground">{issue.location}</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Calendar className="h-5 w-5 mt-1 text-muted-foreground" />
            <div className="grid gap-1">
              <p className="font-semibold">Reported On</p>
              <p className="text-muted-foreground">{format(new Date(issue.reportedAt), 'MMMM dd, yyyy')}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
