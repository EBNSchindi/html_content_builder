'use client';

import React, { useState } from 'react';
import {
  BarChart3, GitBranch, Table, Quote, Grid, Workflow,
  Image, LayoutGrid, Monitor, ArrowLeftRight, Type, Search, X
} from 'lucide-react';
import { componentLibraryTemplates, ComponentTemplate } from '@/constants/componentLibraryTemplates';

interface ComponentLibraryProps {
  onSelectTemplate: (template: ComponentTemplate) => void;
}

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  BarChart3,
  GitBranch,
  Table,
  Quote,
  Grid,
  Workflow,
  Image,
  LayoutGrid,
  Monitor,
  ArrowLeftRight,
  Type,
};

export default function ComponentLibrary({ onSelectTemplate }: ComponentLibraryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(componentLibraryTemplates.map(t => t.category)));

  const filteredTemplates = componentLibraryTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="component-library">
      <div className="library-header">
        <h2 className="library-title">Component Library</h2>
        <p className="library-subtitle">11 ready-to-use components</p>
      </div>

      {/* Search */}
      <div className="library-search">
        <Search className="search-icon" size={18} />
        <input
          type="text"
          placeholder="Search components..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="search-clear"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div className="library-categories">
        <button
          className={`category-chip ${!selectedCategory ? 'active' : ''}`}
          onClick={() => setSelectedCategory(null)}
        >
          All
        </button>
        {categories.map(category => (
          <button
            key={category}
            className={`category-chip ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Component Grid */}
      <div className="library-grid">
        {filteredTemplates.map(template => {
          const IconComponent = iconMap[template.icon];
          return (
            <button
              key={template.id}
              className="library-card"
              onClick={() => onSelectTemplate(template)}
              title={template.description}
            >
              <div className="card-icon">
                {IconComponent && <IconComponent size={24} />}
              </div>
              <div className="card-content">
                <h3 className="card-title">{template.name}</h3>
                <p className="card-description">{template.description}</p>
                <span className="card-category">{template.category}</span>
              </div>
            </button>
          );
        })}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="library-empty">
          <p>No components found</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory(null);
            }}
            className="reset-button"
          >
            Clear filters
          </button>
        </div>
      )}

      <style jsx>{`
        .component-library {
          width: 350px;
          height: 100vh;
          background: #f8fafc;
          border-left: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .library-header {
          padding: 24px 20px 16px;
          border-bottom: 1px solid #e2e8f0;
          background: white;
        }

        .library-title {
          font-size: 20px;
          font-weight: 700;
          color: #1e293b;
          margin: 0 0 4px 0;
        }

        .library-subtitle {
          font-size: 13px;
          color: #64748b;
          margin: 0;
        }

        .library-search {
          padding: 16px 20px;
          background: white;
          border-bottom: 1px solid #e2e8f0;
          position: relative;
        }

        .search-icon {
          position: absolute;
          left: 32px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
          pointer-events: none;
        }

        .search-input {
          width: 100%;
          padding: 10px 36px 10px 40px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 14px;
          outline: none;
          transition: all 0.2s;
        }

        .search-input:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }

        .search-clear {
          position: absolute;
          right: 32px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;
          transition: all 0.2s;
        }

        .search-clear:hover {
          background: #f1f5f9;
          color: #64748b;
        }

        .library-categories {
          padding: 16px 20px;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          background: white;
          border-bottom: 1px solid #e2e8f0;
        }

        .category-chip {
          padding: 6px 12px;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          background: white;
          color: #64748b;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .category-chip:hover {
          border-color: #cbd5e1;
          background: #f8fafc;
        }

        .category-chip.active {
          background: #3b82f6;
          color: white;
          border-color: #3b82f6;
        }

        .library-grid {
          flex: 1;
          overflow-y: auto;
          padding: 16px 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .library-card {
          display: flex;
          gap: 12px;
          padding: 16px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s;
          text-align: left;
          width: 100%;
        }

        .library-card:hover {
          border-color: #3b82f6;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
          transform: translateY(-2px);
        }

        .library-card:active {
          transform: translateY(0);
        }

        .card-icon {
          width: 48px;
          height: 48px;
          min-width: 48px;
          border-radius: 10px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .card-content {
          flex: 1;
          min-width: 0;
        }

        .card-title {
          font-size: 15px;
          font-weight: 700;
          color: #1e293b;
          margin: 0 0 4px 0;
        }

        .card-description {
          font-size: 12px;
          color: #64748b;
          margin: 0 0 8px 0;
          line-height: 1.4;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }

        .card-category {
          display: inline-block;
          font-size: 11px;
          font-weight: 600;
          padding: 3px 8px;
          border-radius: 10px;
          background: #f1f5f9;
          color: #475569;
        }

        .library-empty {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          color: #94a3b8;
        }

        .library-empty p {
          margin: 0 0 16px 0;
          font-size: 14px;
        }

        .reset-button {
          padding: 8px 16px;
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .reset-button:hover {
          background: #2563eb;
        }

        /* Custom scrollbar */
        .library-grid::-webkit-scrollbar {
          width: 8px;
        }

        .library-grid::-webkit-scrollbar-track {
          background: transparent;
        }

        .library-grid::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }

        .library-grid::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
}
