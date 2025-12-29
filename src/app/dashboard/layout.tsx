import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Life Dashboard | Logan De Groff',
  description: 'Personal life tracking dashboard - Track habits, goals, and daily progress',
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

