'use client';

import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface SourcesPanelProps {
  sources: string[];
}

export default function SourcesPanel({ sources }: SourcesPanelProps) {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <h3 className="flex items-center text-lg font-semibold">
          <svg
            className="mr-2 h-5 w-5 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
          Documentation Sources
        </h3>

        {sources.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Ask a question to see relevant documentation sources
          </p>
        ) : (
          <div className="space-y-2">
            {sources.map((source, index) => (
              <div
                key={index}
                className="flex cursor-pointer items-start rounded-lg bg-gray-50 p-3 transition-colors hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700"
              >
                <div className="mt-0.5 shrink-0">
                  <svg
                    className="h-4 w-4 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <div className="ml-3 flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {source}
                  </p>
                  <Badge variant="outline" className="mt-1 text-xs">
                    Reference #{index + 1}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}

        {sources.length > 0 && (
          <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
            Click on a source to view full documentation (feature coming soon)
          </p>
        )}
      </div>
    </Card>
  );
}
