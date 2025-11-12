export interface ComponentTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  html: string;
  css: string;
  width?: number;
  height?: number;
}

export const componentLibraryTemplates: ComponentTemplate[] = [
  {
    id: 'kpi-card',
    name: 'KPI Card',
    category: 'Metrics',
    description: 'Display metrics with values, trends, and colors',
    icon: 'BarChart3',
    width: 400,
    height: 300,
    html: `<div class="kpi-card">
  <div class="kpi-header">
    <h3 class="kpi-title">Total Revenue</h3>
    <span class="kpi-trend positive">+12.5%</span>
  </div>
  <div class="kpi-value">$142,890</div>
  <div class="kpi-subtitle">vs last month: $127,012</div>
  <div class="kpi-chart">
    <div class="mini-bar" style="height: 60%"></div>
    <div class="mini-bar" style="height: 80%"></div>
    <div class="mini-bar" style="height: 70%"></div>
    <div class="mini-bar" style="height: 90%"></div>
    <div class="mini-bar" style="height: 100%"></div>
  </div>
</div>`,
    css: `.kpi-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  padding: 32px;
  color: white;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  height: 100%;
  display: flex;
  flex-direction: column;
  box-shadow: 0 10px 40px rgba(0,0,0,0.1);
}

.kpi-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.kpi-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
  opacity: 0.9;
}

.kpi-trend {
  font-size: 16px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 8px;
  background: rgba(255,255,255,0.2);
}

.kpi-trend.positive {
  color: #10b981;
  background: rgba(16,185,129,0.2);
}

.kpi-value {
  font-size: 48px;
  font-weight: 800;
  margin: 8px 0;
  line-height: 1;
}

.kpi-subtitle {
  font-size: 14px;
  opacity: 0.8;
  margin-bottom: 24px;
}

.kpi-chart {
  display: flex;
  gap: 8px;
  align-items: flex-end;
  height: 60px;
  margin-top: auto;
}

.mini-bar {
  flex: 1;
  background: rgba(255,255,255,0.4);
  border-radius: 4px;
  transition: all 0.3s;
}

.mini-bar:hover {
  background: rgba(255,255,255,0.6);
}`
  },
  {
    id: 'timeline',
    name: 'Timeline',
    category: 'Planning',
    description: 'Roadmap with status indicators',
    icon: 'GitBranch',
    width: 800,
    height: 500,
    html: `<div class="timeline-container">
  <h2 class="timeline-title">Product Roadmap 2024</h2>
  <div class="timeline">
    <div class="timeline-item completed">
      <div class="timeline-marker"></div>
      <div class="timeline-content">
        <div class="timeline-status">Completed</div>
        <h3>Q1 - Foundation</h3>
        <p>Core platform architecture and user authentication</p>
        <span class="timeline-date">Jan - Mar 2024</span>
      </div>
    </div>
    <div class="timeline-item active">
      <div class="timeline-marker"></div>
      <div class="timeline-content">
        <div class="timeline-status">In Progress</div>
        <h3>Q2 - Feature Development</h3>
        <p>Component library and editor interface</p>
        <span class="timeline-date">Apr - Jun 2024</span>
      </div>
    </div>
    <div class="timeline-item planned">
      <div class="timeline-marker"></div>
      <div class="timeline-content">
        <div class="timeline-status">Planned</div>
        <h3>Q3 - Enhancement</h3>
        <p>Advanced features and integrations</p>
        <span class="timeline-date">Jul - Sep 2024</span>
      </div>
    </div>
    <div class="timeline-item planned">
      <div class="timeline-marker"></div>
      <div class="timeline-content">
        <div class="timeline-status">Planned</div>
        <h3>Q4 - Scale</h3>
        <p>Performance optimization and scaling</p>
        <span class="timeline-date">Oct - Dec 2024</span>
      </div>
    </div>
  </div>
</div>`,
    css: `.timeline-container {
  padding: 40px;
  background: #ffffff;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}

.timeline-title {
  font-size: 32px;
  font-weight: 800;
  margin: 0 0 40px 0;
  color: #1e293b;
}

.timeline {
  position: relative;
  padding-left: 40px;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 12px;
  top: 8px;
  bottom: 8px;
  width: 3px;
  background: linear-gradient(180deg, #10b981 0%, #3b82f6 50%, #e5e7eb 100%);
}

.timeline-item {
  position: relative;
  padding-bottom: 40px;
}

.timeline-marker {
  position: absolute;
  left: -34px;
  top: 4px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 4px solid #e5e7eb;
  background: #ffffff;
}

.timeline-item.completed .timeline-marker {
  background: #10b981;
  border-color: #10b981;
}

.timeline-item.active .timeline-marker {
  background: #3b82f6;
  border-color: #3b82f6;
  box-shadow: 0 0 0 4px rgba(59,130,246,0.2);
}

.timeline-content {
  background: #f8fafc;
  padding: 24px;
  border-radius: 12px;
  border-left: 4px solid #e5e7eb;
}

.timeline-item.completed .timeline-content {
  border-left-color: #10b981;
}

.timeline-item.active .timeline-content {
  border-left-color: #3b82f6;
  background: #eff6ff;
}

.timeline-status {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 12px;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.timeline-item.completed .timeline-status {
  background: #d1fae5;
  color: #065f46;
}

.timeline-item.active .timeline-status {
  background: #dbeafe;
  color: #1e40af;
}

.timeline-item.planned .timeline-status {
  background: #f1f5f9;
  color: #64748b;
}

.timeline-content h3 {
  font-size: 20px;
  font-weight: 700;
  margin: 0 0 8px 0;
  color: #1e293b;
}

.timeline-content p {
  margin: 0 0 12px 0;
  color: #64748b;
  font-size: 15px;
  line-height: 1.6;
}

.timeline-date {
  font-size: 13px;
  color: #94a3b8;
  font-weight: 600;
}`
  },
  {
    id: 'comparison-table',
    name: 'Comparison Table',
    category: 'Data',
    description: 'Feature comparison grid',
    icon: 'Table',
    width: 900,
    height: 600,
    html: `<div class="comparison-container">
  <h2 class="comparison-title">Plan Comparison</h2>
  <table class="comparison-table">
    <thead>
      <tr>
        <th>Feature</th>
        <th>Starter</th>
        <th class="highlight">Professional</th>
        <th>Enterprise</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="feature-name">Users</td>
        <td>Up to 5</td>
        <td class="highlight">Up to 50</td>
        <td>Unlimited</td>
      </tr>
      <tr>
        <td class="feature-name">Storage</td>
        <td>10 GB</td>
        <td class="highlight">100 GB</td>
        <td>1 TB</td>
      </tr>
      <tr>
        <td class="feature-name">Components</td>
        <td><span class="check">✓</span> 50 components</td>
        <td class="highlight"><span class="check">✓</span> Unlimited</td>
        <td><span class="check">✓</span> Unlimited</td>
      </tr>
      <tr>
        <td class="feature-name">Export Quality</td>
        <td>Standard</td>
        <td class="highlight">High (4K)</td>
        <td>Ultra (8K)</td>
      </tr>
      <tr>
        <td class="feature-name">Support</td>
        <td>Email</td>
        <td class="highlight">Priority Email</td>
        <td>24/7 Phone + Email</td>
      </tr>
      <tr>
        <td class="feature-name">API Access</td>
        <td><span class="cross">✗</span></td>
        <td class="highlight"><span class="check">✓</span></td>
        <td><span class="check">✓</span></td>
      </tr>
      <tr>
        <td class="feature-name">Price</td>
        <td class="price">$29<span>/mo</span></td>
        <td class="highlight price">$99<span>/mo</span></td>
        <td class="price">$299<span>/mo</span></td>
      </tr>
    </tbody>
  </table>
</div>`,
    css: `.comparison-container {
  padding: 40px;
  background: #ffffff;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}

.comparison-title {
  font-size: 32px;
  font-weight: 800;
  margin: 0 0 32px 0;
  color: #1e293b;
  text-align: center;
}

.comparison-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.comparison-table thead th {
  background: #f8fafc;
  padding: 20px;
  text-align: center;
  font-weight: 700;
  font-size: 16px;
  color: #475569;
  border-bottom: 2px solid #e2e8f0;
}

.comparison-table thead th:first-child {
  text-align: left;
  color: #1e293b;
}

.comparison-table thead th.highlight {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  position: relative;
}

.comparison-table tbody td {
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
  text-align: center;
  color: #64748b;
  font-size: 15px;
}

.comparison-table tbody td.feature-name {
  font-weight: 600;
  text-align: left;
  color: #334155;
}

.comparison-table tbody td.highlight {
  background: #faf5ff;
  font-weight: 600;
  color: #1e293b;
}

.comparison-table tbody tr:last-child td {
  border-bottom: none;
}

.check {
  color: #10b981;
  font-size: 18px;
  font-weight: 700;
}

.cross {
  color: #ef4444;
  font-size: 18px;
  font-weight: 700;
}

.price {
  font-size: 24px;
  font-weight: 800;
  color: #1e293b;
}

.price span {
  font-size: 14px;
  font-weight: 500;
  color: #94a3b8;
}`
  },
  {
    id: 'quote',
    name: 'Quote',
    category: 'Content',
    description: 'Testimonial card with attribution',
    icon: 'Quote',
    width: 600,
    height: 400,
    html: `<div class="quote-card">
  <div class="quote-icon">"</div>
  <blockquote class="quote-text">
    This tool has completely transformed how we create presentation content. The component library is incredibly intuitive and saves us hours of work every week.
  </blockquote>
  <div class="quote-author">
    <div class="author-avatar">SK</div>
    <div class="author-info">
      <div class="author-name">Sarah Kennedy</div>
      <div class="author-title">Design Director, TechCorp</div>
    </div>
  </div>
  <div class="quote-rating">
    <span class="star">★</span>
    <span class="star">★</span>
    <span class="star">★</span>
    <span class="star">★</span>
    <span class="star">★</span>
  </div>
</div>`,
    css: `.quote-card {
  background: linear-gradient(135deg, #f6f8fb 0%, #ffffff 100%);
  border-radius: 20px;
  padding: 48px;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  box-shadow: 0 20px 60px rgba(0,0,0,0.1);
  border: 1px solid #e2e8f0;
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.quote-icon {
  font-size: 80px;
  line-height: 1;
  color: #667eea;
  font-family: Georgia, serif;
  opacity: 0.3;
  position: absolute;
  top: 24px;
  left: 32px;
}

.quote-text {
  font-size: 20px;
  line-height: 1.7;
  color: #334155;
  margin: 40px 0 32px 0;
  font-style: italic;
  font-weight: 500;
  flex: 1;
}

.quote-author {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}

.author-avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 20px;
}

.author-name {
  font-size: 18px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 4px;
}

.author-title {
  font-size: 14px;
  color: #64748b;
}

.quote-rating {
  display: flex;
  gap: 4px;
}

.star {
  color: #fbbf24;
  font-size: 20px;
}`
  },
  {
    id: 'feature-grid',
    name: 'Feature Grid',
    category: 'Layout',
    description: '2x2 or 4-grid layouts with icons',
    icon: 'Grid',
    width: 800,
    height: 600,
    html: `<div class="feature-grid-container">
  <h2 class="grid-title">Key Features</h2>
  <div class="feature-grid">
    <div class="feature-item">
      <div class="feature-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 2L2 7L12 12L22 7L12 2Z"/>
          <path d="M2 17L12 22L22 17"/>
          <path d="M2 12L12 17L22 12"/>
        </svg>
      </div>
      <h3 class="feature-title">Component Library</h3>
      <p class="feature-desc">11 pre-built component types ready to customize and export</p>
    </div>
    <div class="feature-item">
      <div class="feature-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="3" width="18" height="18" rx="2"/>
          <path d="M3 9H21"/>
          <path d="M9 21V9"/>
        </svg>
      </div>
      <h3 class="feature-title">Live Preview</h3>
      <p class="feature-desc">See changes in real-time with instant visual feedback</p>
    </div>
    <div class="feature-item">
      <div class="feature-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15V19A2 2 0 0119 21H5A2 2 0 013 19V15"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
      </div>
      <h3 class="feature-title">Export to PNG</h3>
      <p class="feature-desc">High-quality exports perfect for PowerPoint presentations</p>
    </div>
    <div class="feature-item">
      <div class="feature-icon" style="background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="16 18 22 12 16 6"/>
          <polyline points="8 6 2 12 8 18"/>
        </svg>
      </div>
      <h3 class="feature-title">Custom Code</h3>
      <p class="feature-desc">Full HTML & CSS editing for complete customization</p>
    </div>
  </div>
</div>`,
    css: `.feature-grid-container {
  padding: 48px;
  background: #ffffff;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}

.grid-title {
  font-size: 36px;
  font-weight: 800;
  margin: 0 0 40px 0;
  color: #1e293b;
  text-align: center;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;
}

.feature-item {
  background: #ffffff;
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  border: 1px solid #f1f5f9;
  transition: all 0.3s;
}

.feature-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0,0,0,0.12);
}

.feature-icon {
  width: 64px;
  height: 64px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-bottom: 20px;
}

.feature-title {
  font-size: 22px;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 12px 0;
}

.feature-desc {
  font-size: 15px;
  color: #64748b;
  line-height: 1.6;
  margin: 0;
}`
  },
  {
    id: 'process-steps',
    name: 'Process Steps',
    category: 'Flow',
    description: 'Sequential workflow visualization',
    icon: 'Workflow',
    width: 900,
    height: 400,
    html: `<div class="process-container">
  <h2 class="process-title">How It Works</h2>
  <div class="process-steps">
    <div class="step">
      <div class="step-number">1</div>
      <div class="step-content">
        <h3>Choose Template</h3>
        <p>Select from 11 component types</p>
      </div>
    </div>
    <div class="step-arrow">→</div>
    <div class="step">
      <div class="step-number">2</div>
      <div class="step-content">
        <h3>Customize</h3>
        <p>Edit HTML & CSS to match your needs</p>
      </div>
    </div>
    <div class="step-arrow">→</div>
    <div class="step">
      <div class="step-number">3</div>
      <div class="step-content">
        <h3>Preview</h3>
        <p>See live changes in real-time</p>
      </div>
    </div>
    <div class="step-arrow">→</div>
    <div class="step">
      <div class="step-number">4</div>
      <div class="step-content">
        <h3>Export</h3>
        <p>Download as high-quality PNG</p>
      </div>
    </div>
  </div>
</div>`,
    css: `.process-container {
  padding: 48px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  border-radius: 20px;
}

.process-title {
  font-size: 36px;
  font-weight: 800;
  margin: 0 0 48px 0;
  color: #ffffff;
  text-align: center;
}

.process-steps {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.step {
  flex: 1;
  background: rgba(255,255,255,0.15);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 24px;
  text-align: center;
  border: 2px solid rgba(255,255,255,0.2);
  transition: all 0.3s;
}

.step:hover {
  background: rgba(255,255,255,0.25);
  transform: scale(1.05);
}

.step-number {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #ffffff;
  color: #667eea;
  font-size: 28px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.step-content h3 {
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 8px 0;
}

.step-content p {
  font-size: 14px;
  color: rgba(255,255,255,0.9);
  margin: 0;
  line-height: 1.5;
}

.step-arrow {
  font-size: 32px;
  color: rgba(255,255,255,0.6);
  font-weight: 300;
  flex-shrink: 0;
}`
  },
  {
    id: 'image-card',
    name: 'Image Card',
    category: 'Media',
    description: 'Image with text overlay and border',
    icon: 'Image',
    width: 500,
    height: 600,
    html: `<div class="image-card">
  <div class="image-wrapper">
    <div class="placeholder-image">
      <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <circle cx="8.5" cy="8.5" r="1.5"/>
        <path d="M21 15L16 10L5 21"/>
      </svg>
    </div>
  </div>
  <div class="card-overlay">
    <div class="overlay-tag">Product Launch</div>
    <h3 class="overlay-title">Innovative Design System</h3>
    <p class="overlay-desc">Streamline your workflow with our comprehensive component library</p>
  </div>
</div>`,
    css: `.image-card {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  height: 100%;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  border: 4px solid #ffffff;
}

.image-wrapper {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.placeholder-image {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255,255,255,0.4);
}

.card-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 70%, transparent 100%);
  padding: 48px 32px 32px;
  color: white;
}

.overlay-tag {
  display: inline-block;
  background: rgba(255,255,255,0.2);
  backdrop-filter: blur(10px);
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 12px;
}

.overlay-title {
  font-size: 28px;
  font-weight: 800;
  margin: 0 0 12px 0;
  line-height: 1.2;
}

.overlay-desc {
  font-size: 16px;
  margin: 0;
  opacity: 0.9;
  line-height: 1.5;
}`
  },
  {
    id: 'image-grid',
    name: 'Image Grid',
    category: 'Media',
    description: '4-image portfolio layout',
    icon: 'LayoutGrid',
    width: 800,
    height: 800,
    html: `<div class="image-grid-container">
  <h2 class="image-grid-title">Our Portfolio</h2>
  <div class="image-grid">
    <div class="grid-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
      <div class="grid-overlay">
        <span class="grid-label">Project Alpha</span>
      </div>
    </div>
    <div class="grid-image" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
      <div class="grid-overlay">
        <span class="grid-label">Project Beta</span>
      </div>
    </div>
    <div class="grid-image" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
      <div class="grid-overlay">
        <span class="grid-label">Project Gamma</span>
      </div>
    </div>
    <div class="grid-image" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
      <div class="grid-overlay">
        <span class="grid-label">Project Delta</span>
      </div>
    </div>
  </div>
</div>`,
    css: `.image-grid-container {
  padding: 40px;
  background: #ffffff;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}

.image-grid-title {
  font-size: 36px;
  font-weight: 800;
  margin: 0 0 32px 0;
  color: #1e293b;
  text-align: center;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.grid-image {
  aspect-ratio: 1;
  border-radius: 16px;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
}

.grid-image:hover {
  transform: scale(1.02);
  box-shadow: 0 20px 40px rgba(0,0,0,0.15);
}

.grid-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%);
  display: flex;
  align-items: flex-end;
  padding: 24px;
  opacity: 0;
  transition: opacity 0.3s;
}

.grid-image:hover .grid-overlay {
  opacity: 1;
}

.grid-label {
  color: white;
  font-size: 20px;
  font-weight: 700;
}`
  },
  {
    id: 'hero-banner',
    name: 'Hero Banner',
    category: 'Marketing',
    description: 'Full-width banner with CTA',
    icon: 'Monitor',
    width: 1200,
    height: 500,
    html: `<div class="hero-banner">
  <div class="hero-content">
    <div class="hero-badge">New Release</div>
    <h1 class="hero-title">Build Beautiful Presentations Faster</h1>
    <p class="hero-subtitle">Create stunning PowerPoint components with our intuitive visual editor. No design skills required.</p>
    <div class="hero-cta">
      <button class="cta-primary">Get Started Free</button>
      <button class="cta-secondary">View Demo</button>
    </div>
    <div class="hero-stats">
      <div class="stat">
        <div class="stat-value">50K+</div>
        <div class="stat-label">Active Users</div>
      </div>
      <div class="stat-divider"></div>
      <div class="stat">
        <div class="stat-value">1M+</div>
        <div class="stat-label">Components Created</div>
      </div>
      <div class="stat-divider"></div>
      <div class="stat">
        <div class="stat-value">4.9/5</div>
        <div class="stat-label">User Rating</div>
      </div>
    </div>
  </div>
</div>`,
    css: `.hero-banner {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 80px 60px;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  color: white;
  position: relative;
  overflow: hidden;
}

.hero-banner::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -10%;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
  border-radius: 50%;
}

.hero-content {
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 1;
}

.hero-badge {
  display: inline-block;
  background: rgba(255,255,255,0.2);
  backdrop-filter: blur(10px);
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 24px;
  border: 1px solid rgba(255,255,255,0.3);
}

.hero-title {
  font-size: 56px;
  font-weight: 900;
  margin: 0 0 20px 0;
  line-height: 1.1;
  letter-spacing: -1px;
}

.hero-subtitle {
  font-size: 20px;
  margin: 0 0 40px 0;
  opacity: 0.95;
  line-height: 1.6;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
}

.hero-cta {
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-bottom: 60px;
}

.cta-primary, .cta-secondary {
  padding: 16px 32px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: all 0.3s;
}

.cta-primary {
  background: white;
  color: #667eea;
}

.cta-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.2);
}

.cta-secondary {
  background: rgba(255,255,255,0.15);
  backdrop-filter: blur(10px);
  color: white;
  border: 2px solid rgba(255,255,255,0.3);
}

.cta-secondary:hover {
  background: rgba(255,255,255,0.25);
}

.hero-stats {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 32px;
  padding-top: 40px;
  border-top: 1px solid rgba(255,255,255,0.2);
}

.stat-value {
  font-size: 32px;
  font-weight: 800;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 13px;
  opacity: 0.8;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stat-divider {
  width: 1px;
  height: 40px;
  background: rgba(255,255,255,0.3);
}`
  },
  {
    id: 'before-after',
    name: 'Before/After',
    category: 'Comparison',
    description: 'Side-by-side comparison',
    icon: 'ArrowLeftRight',
    width: 900,
    height: 500,
    html: `<div class="before-after-container">
  <h2 class="before-after-title">The Difference</h2>
  <div class="before-after-grid">
    <div class="before-section">
      <div class="section-label before-label">Before</div>
      <div class="comparison-content">
        <div class="comparison-icon bad">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="15" y1="9" x2="9" y2="15"/>
            <line x1="9" y1="9" x2="15" y2="15"/>
          </svg>
        </div>
        <ul class="comparison-list">
          <li>Manual slide creation</li>
          <li>Inconsistent designs</li>
          <li>Hours of formatting</li>
          <li>Copy-paste errors</li>
          <li>Limited templates</li>
        </ul>
      </div>
    </div>
    <div class="divider-line"></div>
    <div class="after-section">
      <div class="section-label after-label">After</div>
      <div class="comparison-content">
        <div class="comparison-icon good">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M9 12L11 14L15 10"/>
          </svg>
        </div>
        <ul class="comparison-list">
          <li>One-click components</li>
          <li>Professional consistency</li>
          <li>Minutes, not hours</li>
          <li>Pixel-perfect exports</li>
          <li>11+ component types</li>
        </ul>
      </div>
    </div>
  </div>
</div>`,
    css: `.before-after-container {
  padding: 48px;
  background: #ffffff;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}

.before-after-title {
  font-size: 36px;
  font-weight: 800;
  margin: 0 0 40px 0;
  color: #1e293b;
  text-align: center;
}

.before-after-grid {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 40px;
  align-items: center;
}

.section-label {
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 8px 16px;
  border-radius: 20px;
  display: inline-block;
  margin-bottom: 24px;
}

.before-label {
  background: #fee2e2;
  color: #991b1b;
}

.after-label {
  background: #d1fae5;
  color: #065f46;
}

.comparison-content {
  background: #f8fafc;
  border-radius: 16px;
  padding: 32px;
  min-height: 300px;
}

.comparison-icon {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
}

.comparison-icon.bad {
  background: #fee2e2;
  color: #dc2626;
}

.comparison-icon.good {
  background: #d1fae5;
  color: #10b981;
}

.comparison-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.comparison-list li {
  padding: 12px 0;
  font-size: 16px;
  color: #334155;
  position: relative;
  padding-left: 32px;
}

.comparison-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  border-radius: 50%;
}

.before-section .comparison-list li::before {
  background: #fca5a5;
}

.after-section .comparison-list li::before {
  background: #6ee7b7;
}

.divider-line {
  width: 2px;
  height: 300px;
  background: linear-gradient(to bottom, #fca5a5 0%, #6ee7b7 100%);
  border-radius: 2px;
}`
  },
  {
    id: 'text-block-classic',
    name: 'Text Block - Classic',
    category: 'Typography',
    description: 'Classic style text block',
    icon: 'Type',
    width: 700,
    height: 500,
    html: `<div class="text-block classic">
  <div class="text-ornament">✦</div>
  <h2 class="text-heading">The Power of Visual Communication</h2>
  <div class="text-subheading">Creating Impact Through Design</div>
  <div class="text-body">
    <p>In today's fast-paced business environment, the ability to communicate complex ideas quickly and effectively has become paramount. Visual components serve as the bridge between data and understanding, transforming abstract concepts into tangible insights.</p>
    <p>Our component library empowers you to create professional-grade presentations that captivate your audience and drive your message home. With carefully crafted templates and intuitive customization options, you can focus on what matters most: your content.</p>
  </div>
  <div class="text-signature">— Design Team</div>
</div>`,
    css: `.text-block {
  padding: 48px 56px;
  font-family: 'Georgia', 'Times New Roman', serif;
  background: #ffffff;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.text-block.classic {
  background: linear-gradient(to bottom, #fefefe 0%, #f8f9fa 100%);
  border: 3px solid #1e293b;
  border-radius: 4px;
}

.text-ornament {
  text-align: center;
  font-size: 24px;
  color: #64748b;
  margin-bottom: 24px;
}

.text-heading {
  font-size: 36px;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 12px 0;
  line-height: 1.2;
  text-align: center;
  letter-spacing: -0.5px;
}

.text-subheading {
  text-align: center;
  font-size: 18px;
  color: #64748b;
  font-style: italic;
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 2px solid #e2e8f0;
}

.text-body p {
  font-size: 17px;
  line-height: 1.8;
  color: #334155;
  margin: 0 0 20px 0;
  text-align: justify;
}

.text-body p:last-child {
  margin-bottom: 32px;
}

.text-signature {
  text-align: right;
  font-style: italic;
  color: #64748b;
  font-size: 16px;
  padding-top: 20px;
  border-top: 1px solid #e2e8f0;
}`
  }
];
