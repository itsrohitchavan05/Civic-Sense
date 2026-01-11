export type IssueStatus = 'Reported' | 'In Progress' | 'Resolved';
export type IssueCategory = 'Road' | 'Sanitation' | 'Water' | 'Public Infrastructure' | 'Other';

export interface Issue {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  location: string;
  status: IssueStatus;
  reportedBy: 'user' | 'community';
  reportedAt: string;
}
