"use client";

import { useState } from 'react';
import { IssueList } from '@/components/issues/issue-list';
import { IssueDetailsModal } from '@/components/issues/issue-details-modal';
import type { Issue } from '@/lib/types';
import { useIssues } from '@/context/issue-context';

export default function MyReportsPage() {
  const { myReports } = useIssues();
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);

  const handleCardClick = (issue: Issue) => {
    setSelectedIssue(issue);
  };

  const handleModalClose = () => {
    setSelectedIssue(null);
  };

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-bold font-headline tracking-tight text-foreground">
          My Reported Issues
        </h1>
        <p className="text-muted-foreground">
          Here are the issues you've reported.
        </p>
      </header>
      <IssueList issues={myReports} onCardClick={handleCardClick} />
      {selectedIssue && (
        <IssueDetailsModal
          issue={selectedIssue}
          isOpen={!!selectedIssue}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
}
