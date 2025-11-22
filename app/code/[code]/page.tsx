import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink, Clock, MousePointer, BarChart2 } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function StatsPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const link = await prisma.link.findUnique({
    where: { shortCode: code },
  });

  if (!link) {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-text-secondary hover:text-text-main transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-bg-card border border-border-color rounded-xl p-8 shadow-sm">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-text-main mb-2">Link Analytics</h1>
                <div className="flex items-center gap-2 text-text-secondary">
                  <span className="font-mono bg-bg-input px-2 py-1 rounded text-sm">/{link.shortCode}</span>
                  <span>•</span>
                  <span className="text-sm">Created {new Date(link.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="p-3 bg-primary-color/10 rounded-xl">
                <BarChart2 className="w-6 h-6 text-primary-color" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-bg-input rounded-xl border border-border-color">
                <div className="flex items-center gap-2 text-text-secondary mb-2">
                  <MousePointer className="w-4 h-4" />
                  <span className="text-sm font-medium">Total Clicks</span>
                </div>
                <p className="text-4xl font-bold text-text-main">{link.clicks}</p>
              </div>
              <div className="p-6 bg-bg-input rounded-xl border border-border-color">
                <div className="flex items-center gap-2 text-text-secondary mb-2">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-medium">Last Activity</span>
                </div>
                <p className="text-lg font-semibold text-text-main mt-1">
                  {link.lastClickedAt
                    ? new Date(link.lastClickedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
                    : 'No clicks yet'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-bg-card border border-border-color rounded-xl p-8 shadow-sm">
             <h3 className="text-lg font-bold text-text-main mb-4">Destination</h3>
             <div className="flex items-start gap-3 p-4 bg-bg-input rounded-lg border border-border-color">
               <div className="mt-1">
                 <ExternalLink className="w-5 h-5 text-text-secondary" />
               </div>
               <div className="break-all text-text-main font-medium">
                 {link.originalUrl}
               </div>
             </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-gray-900 dark:bg-bg-card dark:border dark:border-border-color text-white dark:text-text-main rounded-xl p-8 shadow-lg">
            <h3 className="text-lg font-bold mb-4">Short Link</h3>
            <div className="mb-6">
              <p className="text-gray-400 dark:text-text-secondary text-sm mb-2">Share this link to track clicks</p>
              <Link
                href={`/${link.shortCode}`}
                target="_blank"
                className="text-xl font-bold text-white dark:text-primary-color hover:text-indigo-300 dark:hover:text-primary-hover hover:underline break-all"
              >
                {process.env.NEXT_PUBLIC_BASE_URL || ''}/{link.shortCode}
              </Link>
            </div>
            <div className="pt-6 border-t border-gray-800 dark:border-border-color">
              <p className="text-sm text-gray-400 dark:text-text-secondary">
                This link redirects to your original URL and tracks every visit.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
