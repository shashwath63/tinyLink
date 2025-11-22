'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2, Copy, BarChart2, Link as LinkIcon, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

interface LinkItem {
  id: string;
  originalUrl: string;
  shortCode: string;
  clicks: number;
  lastClickedAt: Date | string | null;
  createdAt: Date | string;
}

interface LinkListProps {
  links: LinkItem[];
}

export default function LinkList({ links }: LinkListProps) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleDelete = async (code: string) => {
    if (!confirm('Are you sure you want to delete this link?')) return;

    setDeletingId(code);
    try {
      const res = await fetch(`/api/links/${code}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        router.refresh();
      } else {
        alert('Failed to delete link');
      }
    } catch (error) {
      console.error('Error deleting link:', error);
      alert('Error deleting link');
    } finally {
      setDeletingId(null);
    }
  };

  const copyToClipboard = (code: string) => {
    const url = `${window.location.origin}/${code}`;
    navigator.clipboard.writeText(url);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  if (links.length === 0) {
    return (
      <div className="text-center py-20 bg-bg-main border border-dashed border-border-color rounded-md">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-bg-main border border-border-color mb-4 shadow-sm">
          <LinkIcon className="w-6 h-6 text-text-secondary" />
        </div>
        <h3 className="text-lg font-medium text-text-main mb-1">No links created yet</h3>
        <p className="text-text-secondary">Create your first link above to get started.</p>
      </div>
    );
  }

  return (
    <div className="bg-bg-main border border-border-color rounded-md shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-text-secondary">
          <thead className="bg-bg-main border-b border-border-color">
            <tr>
              <th className="px-6 py-4 font-medium text-text-main">Short Link</th>
              <th className="px-6 py-4 font-medium text-text-main">Destination</th>
              <th className="px-6 py-4 font-medium text-text-main text-center">Clicks</th>
              <th className="px-6 py-4 font-medium text-text-main">Created</th>
              <th className="px-6 py-4 font-medium text-text-main text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-color">
            {links.map((link) => (
              <tr key={link.id} className="hover:bg-bg-input transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary-color/10 flex items-center justify-center text-primary-color font-bold text-xs border border-primary-color/20">
                      {link.shortCode.substring(0, 1).toUpperCase()}
                    </div>
                    <div>
                      <Link href={`/${link.shortCode}`} target="_blank" className="font-medium text-text-main hover:text-primary-color transition-colors flex items-center gap-1">
                        /{link.shortCode}
                      </Link>
                      <button
                        onClick={() => copyToClipboard(link.shortCode)}
                        className="text-xs text-text-secondary hover:text-text-main rounded-md px-2 py-1 flex items-center gap-1 mt-0.5 transition-all duration-200"
                      >
                        <Copy className="w-3 h-3" /> 
                        {copiedCode === link.shortCode ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 max-w-xs truncate" title={link.originalUrl}>
                  {link.originalUrl}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-color/10 text-primary-color border border-primary-color/20">
                    {link.clicks}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {new Date(link.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                </td>
                <td className="px-6 py-4 text-right whitespace-nowrap">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link
                      href={`/code/${link.shortCode}`}
                      className="p-2 text-text-secondary hover:text-text-main hover:bg-bg-input rounded-md transition-all duration-200 flex items-center"
                      title="Analytics"
                    >
                      <BarChart2 className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(link.shortCode)}
                      disabled={deletingId === link.shortCode}
                      className="p-2 text-text-secondary hover:text-danger-color hover:bg-danger-color/10 rounded-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      title="Delete"
                    >
                      {deletingId === link.shortCode ? (
                        <div className="w-4 h-4 border-2 border-danger-color border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
