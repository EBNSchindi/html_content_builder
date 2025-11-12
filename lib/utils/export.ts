import { toPng } from 'html-to-image';
import type { Component } from '@/types';

export async function exportComponentToPng(component: Component): Promise<void> {
  // Create a temporary container
  const container = document.createElement('div');
  container.style.position = 'absolute';
  container.style.left = '-9999px';
  container.style.top = '0';
  container.style.width = `${component.width || 800}px`;
  container.style.height = `${component.height || 600}px`;
  container.style.background = component.backgroundColor || '#ffffff';
  container.style.padding = '20px';

  // Add the HTML and CSS
  const style = document.createElement('style');
  style.textContent = component.css;
  container.appendChild(style);

  const content = document.createElement('div');
  content.innerHTML = component.html;
  container.appendChild(content);

  document.body.appendChild(container);

  try {
    // Generate the PNG
    const dataUrl = await toPng(container, {
      quality: 1,
      pixelRatio: 2, // 2x for high DPI
      backgroundColor: component.backgroundColor || '#ffffff',
    });

    // Download the image
    const link = document.createElement('a');
    link.download = `${component.name}.png`;
    link.href = dataUrl;
    link.click();
  } catch (error) {
    console.error('Error exporting component:', error);
    throw new Error('Failed to export component. Please try again.');
  } finally {
    // Clean up
    document.body.removeChild(container);
  }
}

export function copyHtmlToClipboard(component: Component): void {
  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
${component.css}
  </style>
</head>
<body>
${component.html}
</body>
</html>`;

  navigator.clipboard.writeText(html).then(
    () => {
      console.log('HTML copied to clipboard');
    },
    (err) => {
      console.error('Failed to copy HTML:', err);
    }
  );
}
