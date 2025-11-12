'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import type { Component } from '@/types';

interface CodeEditorProps {
  isOpen: boolean;
  component: Component | null;
  onClose: () => void;
  onSave: (updates: { name: string; html: string; css: string }) => void;
}

export function CodeEditor({ isOpen, component, onClose, onSave }: CodeEditorProps) {
  const [name, setName] = useState('');
  const [html, setHtml] = useState('');
  const [css, setCss] = useState('');
  const [preview, setPreview] = useState('');
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Debounced preview update
  const updatePreview = useCallback((newHtml: string, newCss: string) => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      setPreview(`<style>${newCss}</style>${newHtml}`);
    }, 300);
  }, []);

  useEffect(() => {
    if (component) {
      setName(component.name);
      setHtml(component.html);
      setCss(component.css);
      setPreview(`<style>${component.css}</style>${component.html}`);
    }
  }, [component]);

  const handleHtmlChange = (value: string) => {
    setHtml(value);
    updatePreview(value, css);
  };

  const handleCssChange = (value: string) => {
    setCss(value);
    updatePreview(html, value);
  };

  const handleSave = () => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    onSave({ name, html, css });
    onClose();
  };

  const handleCancel = () => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    if (component) {
      setName(component.name);
      setHtml(component.html);
      setCss(component.css);
      setPreview(`<style>${component.css}</style>${component.html}`);
    }
    onClose();
  };

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleCancel}
      title={component ? `Edit: ${component.name}` : 'Edit Component'}
      className="w-[95vw] max-w-7xl h-[90vh]"
    >
      <div className="flex flex-col h-full p-6">
        {/* Component Name */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Component Name
          </label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter component name"
          />
        </div>

        {/* Split Layout: Left side (editors) and Right side (preview) */}
        <div className="flex-1 grid grid-cols-2 gap-6 overflow-hidden">
          {/* Left Side - Editors */}
          <div className="flex flex-col overflow-hidden">
            {/* HTML Editor */}
            <div className="flex flex-col flex-1 min-h-0">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                HTML
              </label>
              <textarea
                value={html}
                onChange={(e) => handleHtmlChange(e.target.value)}
                className="flex-1 font-mono text-sm p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                placeholder="Enter HTML content..."
                spellCheck={false}
              />
            </div>

            {/* CSS Editor */}
            <div className="flex flex-col flex-1 min-h-0 mt-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                CSS
              </label>
              <textarea
                value={css}
                onChange={(e) => handleCssChange(e.target.value)}
                className="flex-1 font-mono text-sm p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                placeholder="Enter CSS styles..."
                spellCheck={false}
              />
            </div>
          </div>

          {/* Right Side - Live Preview */}
          <div className="flex flex-col overflow-hidden">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Live Preview
            </label>
            <div className="flex-1 border border-gray-300 dark:border-gray-600 rounded-md overflow-auto bg-white dark:bg-gray-800">
              <iframe
                className="w-full h-full border-none"
                sandbox="allow-scripts allow-same-origin"
                srcDoc={preview}
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-6 mt-4 border-t border-gray-200 dark:border-gray-700">
          <Button onClick={handleCancel} variant="secondary">
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!name.trim()}>
            Save Changes
          </Button>
        </div>
      </div>
    </Modal>
  );
}
