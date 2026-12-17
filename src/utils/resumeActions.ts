import { PERSONAL_INFO } from '../data/portfolioData';
import { generateResumeHtmlDocument } from './portfolioLogic';

const fileName = () => `${PERSONAL_INFO.fullName.replace(/\s+/g, '_')}_Resume.html`;

/** Downloads the generated resume as a standalone HTML file. */
export function downloadResume() {
  const blob = new Blob([generateResumeHtmlDocument()], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName();
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Prints (or "Save as PDF") only the resume document, by loading it into a
 * hidden iframe — rather than printing the whole portfolio page.
 */
export function printResume() {
  // Focus moves into the iframe to print; hand it back afterwards so keyboard
  // users (Escape to close the modal, Tab) aren't stranded in a hidden frame.
  const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const iframe = document.createElement('iframe');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.tabIndex = -1;
  Object.assign(iframe.style, {
    position: 'fixed',
    right: '0',
    bottom: '0',
    width: '0',
    height: '0',
    border: '0',
    opacity: '0',
  });

  let removed = false;
  const remove = () => {
    if (removed) return;
    removed = true;
    if (document.activeElement === iframe) previousFocus?.focus();
    window.setTimeout(() => iframe.remove(), 500);
  };

  iframe.onload = () => {
    const frameWindow = iframe.contentWindow;
    if (!frameWindow) return remove();
    frameWindow.addEventListener('afterprint', remove, { once: true });
    frameWindow.focus();
    frameWindow.print();
    previousFocus?.focus();
    // Fallback cleanup for browsers that never fire afterprint.
    window.setTimeout(remove, 60_000);
  };

  iframe.srcdoc = generateResumeHtmlDocument();
  document.body.appendChild(iframe);
}
