'use client';

import { useEffect, useRef } from 'react';
import type { Component } from '@/types';
import { cn } from '@/lib/utils/cn';

interface ComponentPreviewProps {
  component: Component | null;
  zoom: number;
  backgroundColor: string;
}

export function ComponentPreview({
  component,
  zoom,
  backgroundColor,
}: ComponentPreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!component || !iframeRef.current) return;

    const iframe = iframeRef.current;
    const doc = iframe.contentDocument || iframe.contentWindow?.document;

    if (!doc) return;

    // Create the HTML document
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            * {
              box-sizing: border-box;
              margin: 0;
              padding: 0;
            }
            body {
              background: ${backgroundColor};
              padding: 20px;
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            }
            ${component.css}
          </style>
        </head>
        <body>
          ${component.html}
        </body>
      </html>
    `;

    doc.open();
    doc.write(htmlContent);
    doc.close();
  }, [component, backgroundColor]);

  if (!component) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="text-gray-400 dark:text-gray-600 mb-2">
            <svg
              className="w-24 h-24 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-1">
            No component selected
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Select a component from the sidebar or create a new one
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-full">
      <div
        className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 transition-transform"
        style={{
          transform: `scale(${zoom / 100})`,
          transformOrigin: 'center',
        }}
      >
        <iframe
          ref={iframeRef}
          className="w-full h-full border-none"
          style={{
            width: component.width || 800,
            height: component.height || 600,
            minWidth: 400,
            minHeight: 300,
          }}
          sandbox="allow-same-origin"
          title="Component Preview"
        />
      </div>
    </div>
  );
}
