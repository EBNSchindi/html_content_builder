import type { ComponentTemplate } from '@/types';

export const DEFAULT_TEMPLATES: ComponentTemplate[] = [
  {
    name: 'Blank Canvas',
    html: '<div class="container">\n  <!-- Your content here -->\n</div>',
    css: '.container {\n  padding: 20px;\n}',
    category: 'Basic',
    width: 400,
    height: 200,
    backgroundColor: '#ffffff',
  },
  {
    name: 'Card',
    html: `<div class="card">
  <h2 class="card-title">Card Title</h2>
  <p class="card-content">
    This is a simple card component with a title and description.
    Perfect for showcasing features or information.
  </p>
</div>`,
    css: `.card {
  background: white;
  border-radius: 12px;
  padding: 32px;
  max-width: 400px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.card-title {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 12px;
}

.card-content {
  font-size: 16px;
  color: #6b7280;
  line-height: 1.6;
}`,
    category: 'Components',
    width: 450,
    height: 300,
    backgroundColor: '#f9fafb',
  },
  {
    name: 'Stats Dashboard',
    html: `<div class="stats-container">
  <div class="stat-card">
    <div class="stat-value">24.5K</div>
    <div class="stat-label">Total Users</div>
  </div>
  <div class="stat-card">
    <div class="stat-value">$12.3K</div>
    <div class="stat-label">Revenue</div>
  </div>
  <div class="stat-card">
    <div class="stat-value">98.2%</div>
    <div class="stat-label">Uptime</div>
  </div>
</div>`,
    css: `.stats-container {
  display: flex;
  gap: 24px;
}

.stat-card {
  background: white;
  border-radius: 8px;
  padding: 24px;
  min-width: 150px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  color: #3b82f6;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}`,
    category: 'Dashboard',
    width: 600,
    height: 200,
    backgroundColor: '#f9fafb',
  },
  {
    name: 'Timeline',
    html: `<div class="timeline">
  <div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
      <h3>Project Started</h3>
      <p>Initial planning and setup phase</p>
      <span class="timeline-date">January 2024</span>
    </div>
  </div>
  <div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
      <h3>Development Phase</h3>
      <p>Core features implemented</p>
      <span class="timeline-date">March 2024</span>
    </div>
  </div>
  <div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
      <h3>Launch</h3>
      <p>Product released to public</p>
      <span class="timeline-date">June 2024</span>
    </div>
  </div>
</div>`,
    css: `.timeline {
  position: relative;
  padding-left: 40px;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 12px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #e5e7eb;
}

.timeline-item {
  position: relative;
  margin-bottom: 32px;
}

.timeline-marker {
  position: absolute;
  left: -33px;
  top: 4px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #3b82f6;
  border: 3px solid white;
  box-shadow: 0 0 0 2px #3b82f6;
}

.timeline-content h3 {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 4px;
}

.timeline-content p {
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 8px;
}

.timeline-date {
  font-size: 12px;
  color: #9ca3af;
  font-weight: 500;
}`,
    category: 'Timeline',
    width: 500,
    height: 350,
    backgroundColor: '#ffffff',
  },
  {
    name: 'Feature Grid',
    html: `<div class="feature-grid">
  <div class="feature-item">
    <div class="feature-icon">⚡</div>
    <h3>Lightning Fast</h3>
    <p>Blazing fast performance with instant updates</p>
  </div>
  <div class="feature-item">
    <div class="feature-icon">🔒</div>
    <h3>Secure</h3>
    <p>Enterprise-grade security and encryption</p>
  </div>
  <div class="feature-item">
    <div class="feature-icon">🎨</div>
    <h3>Customizable</h3>
    <p>Fully customizable to match your brand</p>
  </div>
  <div class="feature-item">
    <div class="feature-icon">📊</div>
    <h3>Analytics</h3>
    <p>Detailed insights and reporting tools</p>
  </div>
</div>`,
    css: `.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  max-width: 700px;
}

.feature-item {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.feature-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.feature-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.feature-item h3 {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
}

.feature-item p {
  font-size: 14px;
  color: #6b7280;
  line-height: 1.5;
}`,
    category: 'Grid',
    width: 700,
    height: 400,
    backgroundColor: '#f9fafb',
  },
  {
    name: 'Quote Block',
    html: `<div class="quote-block">
  <div class="quote-mark">"</div>
  <blockquote class="quote-text">
    This tool has completely transformed the way we create presentations.
    It's intuitive, powerful, and saves us hours of work every week.
  </blockquote>
  <div class="quote-author">
    <div class="author-name">Sarah Johnson</div>
    <div class="author-title">Head of Marketing, TechCorp</div>
  </div>
</div>`,
    css: `.quote-block {
  background: white;
  border-radius: 12px;
  padding: 40px;
  max-width: 600px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  position: relative;
}

.quote-mark {
  font-size: 120px;
  line-height: 1;
  color: #e5e7eb;
  position: absolute;
  top: 20px;
  left: 30px;
  font-family: Georgia, serif;
}

.quote-text {
  font-size: 20px;
  line-height: 1.6;
  color: #1f2937;
  font-style: italic;
  margin: 0 0 24px 0;
  position: relative;
  z-index: 1;
}

.quote-author {
  border-top: 2px solid #e5e7eb;
  padding-top: 16px;
}

.author-name {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
}

.author-title {
  font-size: 14px;
  color: #6b7280;
  margin-top: 4px;
}`,
    category: 'Testimonial',
    width: 650,
    height: 350,
    backgroundColor: '#f9fafb',
  },
  {
    name: 'Comparison Table',
    html: `<div class="comparison">
  <div class="comparison-column">
    <h3 class="comparison-header">Before</h3>
    <ul class="comparison-list">
      <li>Manual processes</li>
      <li>Time-consuming tasks</li>
      <li>Higher error rates</li>
      <li>Limited scalability</li>
    </ul>
  </div>
  <div class="comparison-column highlight">
    <h3 class="comparison-header">After</h3>
    <ul class="comparison-list">
      <li>Automated workflows</li>
      <li>Instant results</li>
      <li>99.9% accuracy</li>
      <li>Unlimited scale</li>
    </ul>
  </div>
</div>`,
    css: `.comparison {
  display: flex;
  gap: 24px;
  max-width: 600px;
}

.comparison-column {
  flex: 1;
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.comparison-column.highlight {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.comparison-header {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 16px;
}

.comparison-column.highlight .comparison-header {
  color: white;
}

.comparison-list {
  list-style: none;
}

.comparison-list li {
  padding: 8px 0;
  padding-left: 24px;
  position: relative;
}

.comparison-list li::before {
  content: '•';
  position: absolute;
  left: 8px;
  color: #3b82f6;
}

.comparison-column.highlight .comparison-list li::before {
  color: #fbbf24;
}`,
    category: 'Comparison',
    width: 650,
    height: 300,
    backgroundColor: '#f9fafb',
  },
  {
    name: 'Process Steps',
    html: `<div class="process-steps">
  <div class="process-step">
    <div class="step-number">1</div>
    <h3>Sign Up</h3>
    <p>Create your free account in seconds</p>
  </div>
  <div class="process-arrow">→</div>
  <div class="process-step">
    <div class="step-number">2</div>
    <h3>Customize</h3>
    <p>Configure settings to your needs</p>
  </div>
  <div class="process-arrow">→</div>
  <div class="process-step">
    <div class="step-number">3</div>
    <h3>Launch</h3>
    <p>Start using the platform immediately</p>
  </div>
</div>`,
    css: `.process-steps {
  display: flex;
  align-items: center;
  gap: 16px;
  max-width: 800px;
}

.process-step {
  flex: 1;
  background: white;
  border-radius: 8px;
  padding: 24px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.step-number {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-size: 24px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 12px;
}

.process-step h3 {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
}

.process-step p {
  font-size: 14px;
  color: #6b7280;
}

.process-arrow {
  font-size: 24px;
  color: #9ca3af;
  flex-shrink: 0;
}`,
    category: 'Process',
    width: 800,
    height: 250,
    backgroundColor: '#f9fafb',
  },
];
