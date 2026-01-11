"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, FileText, User, PlusCircle, Megaphone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { ReportIssueModal } from '../issues/report-issue-modal';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/my-reports', label: 'My Reports', icon: FileText },
  { isModalTrigger: true, label: 'Report', icon: PlusCircle },
  { href: '/profile', label: 'Profile', icon: User },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  const [isReportModalOpen, setReportModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="flex flex-1 justify-center">
        <main className="w-full max-w-4xl flex-1 flex flex-col">
          {isMobile ? (
            <>
              <div className="flex-1 p-4 pb-24">{children}</div>
              <MobileBottomNav onReportClick={() => setReportModalOpen(true)} />
            </>
          ) : (
            <div className="flex">
              <DesktopSidebar onReportClick={() => setReportModalOpen(true)} />
              <div className="flex-1 p-8">{children}</div>
            </div>
          )}
        </main>
      </div>
      <ReportIssueModal isOpen={isReportModalOpen} onClose={() => setReportModalOpen(false)} />
    </div>
  );
}

const DesktopSidebar = ({ onReportClick }: { onReportClick: () => void }) => {
  const pathname = usePathname();

  return (
    <aside className="w-64 sticky top-0 h-screen p-4 pr-0">
      <div className="bg-card h-full rounded-2xl p-4 flex flex-col shadow-sm">
        <Link href="/" className="flex items-center gap-2 p-4">
          <Megaphone className="w-8 h-8 text-primary" />
          <span className="font-headline text-2xl font-bold">Civic Sense</span>
        </Link>
        <nav className="mt-8 flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = item.href === pathname;

            if (item.isModalTrigger) {
              return (
                <button
                  key={item.label}
                  onClick={onReportClick}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-4 py-3 text-lg font-medium transition-colors',
                    'bg-primary text-primary-foreground hover:bg-primary/90'
                  )}
                >
                  <item.icon className="h-6 w-6" />
                  <span>{item.label}</span>
                </button>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href!}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-4 py-3 text-lg font-medium transition-colors',
                  isActive
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
                )}
              >
                <item.icon className="h-6 w-6" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

const MobileBottomNav = ({ onReportClick }: { onReportClick: () => void }) => {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-t-lg z-50">
      <div className="mx-auto flex h-20 max-w-md justify-around">
        {navItems.map((item) => {
          const isActive = item.href === pathname;
          const Icon = item.icon;

          if (item.isModalTrigger) {
            return (
              <button
                key={item.label}
                onClick={onReportClick}
                className="flex flex-col items-center justify-center gap-1 text-primary -translate-y-4"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
                  <Icon className="h-8 w-8" />
                </div>
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href!}
              className={cn(
                'flex flex-col items-center justify-center gap-1 w-full transition-colors',
                isActive ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <Icon className="h-6 w-6" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
