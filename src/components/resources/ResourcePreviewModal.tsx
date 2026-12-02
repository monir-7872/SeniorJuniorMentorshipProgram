'use client';

import React from 'react';
import { SharedResource } from '@/types';
import { getResourceContent, createResourceBlob } from '@/lib/resourceFiles';
import { downloadFile } from '@/lib/utils';
import UserAvatar from '@/components/ui/UserAvatar';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import {
  X,
  Download,
  ExternalLink,
  Printer,
  FileText,
} from 'lucide-react';

interface ResourcePreviewModalProps {
  resource: SharedResource | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ResourcePreviewModal({
  resource,
  isOpen,
  onClose,
}: ResourcePreviewModalProps) {
  useBodyScrollLock(Boolean(isOpen && resource));
  if (!isOpen || !resource) return null;

  const content = getResourceContent(resource);

  const handleDownload = () => {
    const { blob, filename } = createResourceBlob(resource);
    const objectUrl = URL.createObjectURL(blob);
    downloadFile(objectUrl, filename);
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  };

  const handleOpenNewTab = () => {
    const { blob } = createResourceBlob(resource);
    const objectUrl = URL.createObjectURL(blob);
    window.open(objectUrl, '_blank');
    setTimeout(() => URL.revokeObjectURL(objectUrl), 10000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#151F32] border border-slate-200/90 dark:border-[#26334D] rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs shrink-0 border border-indigo-200 dark:border-indigo-800">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                {resource.category} • {resource.fileType}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
                {resource.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenNewTab}
              className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
              title="Open in new browser tab"
            >
              <ExternalLink className="w-4 h-4" />
            </button>
            <button
              onClick={handlePrint}
              className="hidden sm:flex p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
              title="Print / Save as PDF"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
              title="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 custom-scrollbar text-slate-900 dark:text-slate-100 font-sans">
          
          {/* Metadata banner */}
          <div className="p-4 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-3">
              <UserAvatar
                src={resource.authorAvatar}
                name={resource.authorName}
                className="w-10 h-10 rounded-full ring-2 ring-indigo-200 dark:ring-indigo-800"
              />
              <div>
                <p className="font-bold text-slate-900 dark:text-white">{resource.authorName}</p>
                <p className="text-slate-500 dark:text-slate-400 text-xs">{resource.authorRole}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {resource.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Formatted Content View */}
          <div className="prose dark:prose-invert max-w-none text-sm leading-relaxed space-y-4">
            <pre className="whitespace-pre-wrap font-mono text-xs sm:text-sm bg-slate-50 dark:bg-[#0d1527] p-5 rounded-2xl border border-slate-200/80 dark:border-[#26334D] text-slate-800 dark:text-slate-200 overflow-x-auto leading-relaxed">
              {content}
            </pre>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            File format: {resource.fileType} ({resource.fileSize})
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenNewTab}
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open in New Tab</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-600/25 hover:scale-102 active:scale-98 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download File</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
