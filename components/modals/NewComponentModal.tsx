'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { DEFAULT_TEMPLATES } from '@/constants/defaultTemplates';
import type { ComponentTemplate } from '@/types';

interface NewComponentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateComponent: (name: string, template: ComponentTemplate) => void;
}

export function NewComponentModal({
  isOpen,
  onClose,
  onCreateComponent,
}: NewComponentModalProps) {
  const [name, setName] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<string>('blank');

  const handleCreate = () => {
    const template = DEFAULT_TEMPLATES.find((t) => t.name === selectedTemplate);
    if (template && name.trim()) {
      onCreateComponent(name, template);
      setName('');
      setSelectedTemplate('blank');
      onClose();
    }
  };

  const handleClose = () => {
    setName('');
    setSelectedTemplate('blank');
    onClose();
  };

  const selectedTemplateObj = DEFAULT_TEMPLATES.find(
    (t) => t.name === selectedTemplate
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Create New Component"
      className="w-full max-w-4xl max-h-[90vh]"
    >
      <div className="p-6 flex flex-col gap-6 max-h-[calc(90vh-100px)] overflow-y-auto">
        {/* Component Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Component Name
          </label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter component name"
            autoFocus
          />
        </div>

        {/* Template Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Choose Template
          </label>
          <div className="grid grid-cols-2 gap-3 max-h-[250px] overflow-y-auto">
            {DEFAULT_TEMPLATES.map((template) => (
              <button
                key={template.name}
                onClick={() => setSelectedTemplate(template.name)}
                className={`p-4 border-2 rounded-lg text-left transition-all ${
                  selectedTemplate === template.name
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-700'
                }`}
              >
                <div className="font-medium text-gray-900 dark:text-gray-100">{template.name}</div>
                {template.category && (
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{template.category}</div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Template Preview */}
        {selectedTemplate !== 'blank' && selectedTemplateObj && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Preview
            </label>
            <div className="border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 overflow-auto max-h-[300px]">
              <iframe
                className="w-full border-none"
                sandbox="allow-scripts allow-same-origin"
                srcDoc={`<style>${selectedTemplateObj.css}</style>${selectedTemplateObj.html}`}
                style={{ minHeight: '250px' }}
              />
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-4 border-t border-gray-200 dark:border-gray-700 mt-auto">
          <Button onClick={handleClose} variant="secondary">
            Cancel
          </Button>
          <Button onClick={handleCreate} disabled={!name.trim()}>
            Create Component
          </Button>
        </div>
      </div>
    </Modal>
  );
}
