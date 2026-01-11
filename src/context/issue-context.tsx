
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Issue } from '@/lib/types';
import { allIssues as initialIssues } from '@/lib/data';

interface IssueContextType {
  allIssues: Issue[];
  myReports: Issue[];
  addIssue: (issue: Issue) => void;
}

const IssueContext = createContext<IssueContextType | undefined>(undefined);

export function IssueProvider({ children }: { children: ReactNode }) {
  const [issues, setIssues] = useState<Issue[]>(initialIssues);

  const addIssue = (issue: Issue) => {
    setIssues((prevIssues) => [issue, ...prevIssues]);
  };

  const allIssues = issues;
  const myReports = issues.filter((issue) => issue.reportedBy === 'user');

  return (
    <IssueContext.Provider value={{ allIssues, myReports, addIssue }}>
      {children}
    </IssueContext.Provider>
  );
}

export function useIssues() {
  const context = useContext(IssueContext);
  if (context === undefined) {
    throw new Error('useIssues must be used within an IssueProvider');
  }
  return context;
}
