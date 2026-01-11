import type { Issue } from './types';

export const allIssues: Issue[] = [
  {
    id: '1',
    title: 'Large Pothole on Main St',
    description: 'A very large and dangerous pothole has formed in the middle of Main Street near the intersection with Oak Ave. It has already caused a flat tire.',
    category: 'Road',
    location: 'Main St & Oak Ave',
    status: 'Reported',
    reportedBy: 'community',
    reportedAt: '2024-07-20T10:00:00Z',
  },
  {
    id: '2',
    title: 'Overflowing Dumpster',
    description: 'The public dumpster at City Park has been overflowing for three days. It is attracting pests and creating a bad smell.',
    category: 'Sanitation',
    location: 'City Park',
    status: 'In Progress',
    reportedBy: 'community',
    reportedAt: '2024-07-19T14:30:00Z',
  },
  {
    id: '3',
    title: 'No Water Supply',
    description: 'There has been no water supply in the entire neighborhood of Sunset Hills since this morning. No prior notice was given.',
    category: 'Water',
    location: 'Sunset Hills Neighborhood',
    status: 'Reported',
    reportedBy: 'community',
    reportedAt: '2024-07-21T08:00:00Z',
  },
  {
    id: '4',
    title: 'Broken Streetlight',
    description: 'The streetlight at the corner of 5th and Elm is broken, making the area very dark and unsafe at night.',
    category: 'Public Infrastructure',
    location: '5th Ave & Elm St',
    status: 'Resolved',
    reportedBy: 'community',
    reportedAt: '2024-07-15T22:00:00Z',
  },
    {
    id: '5',
    title: 'Waste not collected',
    description: 'Garbage bins on Maple Street have not been collected for over a week, leading to an unsanitary situation.',
    category: 'Sanitation',
    location: 'Maple Street',
    status: 'In Progress',
    reportedBy: 'user',
    reportedAt: '2024-07-18T09:00:00Z',
  },
  {
    id: '6',
    title: 'Damaged Park Bench',
    description: 'A wooden bench in Riverside Park is broken and has sharp splinters, posing a risk to visitors.',
    category: 'Public Infrastructure',
    location: 'Riverside Park',
    status: 'Reported',
    reportedBy: 'user',
    reportedAt: '2024-07-20T11:45:00Z',
  },
];

export const myReports = allIssues.filter((issue) => issue.reportedBy === 'user');

export const issueCategories: Issue['category'][] = [
  'Road',
  'Sanitation',
  'Water',
  'Public Infrastructure',
  'Other',
];
