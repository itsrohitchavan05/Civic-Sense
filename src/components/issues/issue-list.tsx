import type { Issue } from '@/lib/types';
import { IssueCard } from './issue-card';

interface IssueListProps {
  issues: Issue[];
  onCardClick: (issue: Issue) => void;
}

export function IssueList({ issues, onCardClick }: IssueListProps) {
  if (issues.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border text-center p-12 h-64">
        <h3 className="text-xl font-semibold font-headline">No Issues Found</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          There are currently no issues to display.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {issues.map((issue) => (
        <IssueCard key={issue.id} issue={issue} onClick={() => onCardClick(issue)} />
      ))}
    </div>
  );
}
