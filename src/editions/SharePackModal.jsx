import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { portfolioData } from '../data/portfolioData.js';
import { copyToClipboard } from './data.js';
import { sharePackCopy } from './sharePack.js';
import { downloadSvg, qrSvgString } from './qrSvg.js';
import './share-pack.css';

const copy = portfolioData.site.editions;
const FOCUSABLE = 'a[href], button:not([disabled]), textarea, [tabindex]:not([tabindex="-1"])';

const TABS = [
  { id: 'link', label: copy.shareTabLink },
  { id: 'linkedin', label: copy.shareTabLinkedin },
  { id: 'email', label: copy.shareTabEmail },
];

const SharePackModal = ({ meta, onClose }) => {
  const dialogRef = useRef(null);
  const [tab, setTab] = useState('link');
  const [copied, setCopied] = useState(false);
  const pack = useMemo(() => sharePackCopy(meta), [meta]);
  const svg = useMemo(() => qrSvgString(pack.url), [pack.url]);

  const preview =
    tab === 'link'
      ? pack.url
      : tab === 'linkedin'
        ? pack.linkedin
        : `Subject: ${pack.emailSubject}\n\n${pack.emailBody}`;

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector(FOCUSABLE)?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll(FOCUSABLE)];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  const onCopy = async () => {
    const ok = await copyToClipboard(preview);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  const onDownloadQr = () => {
    downloadSvg(`rithvik-${meta.slug}-qr.svg`, svg);
  };

  return createPortal(
    <div className="ed-share-modal ed-share-pack">
      <button type="button" className="ed-share-backdrop" aria-label={copy.shareClose} onClick={onClose} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ed-share-title"
        className="ed-share-dialog"
      >
        <button type="button" className="ed-share-close" onClick={onClose} aria-label={copy.shareClose}>
          ×
        </button>
        <h2 id="ed-share-title">{copy.sharePackTitle}</h2>
        <p className="ed-share-lead">
          {meta.name}. {copy.sharePackLead}
        </p>
        <div className="ed-share-body">
          <div className="ed-share-qr">
            <div
              className="ed-share-qr-svg"
              role="img"
              aria-label={copy.shareQrLabel}
              dangerouslySetInnerHTML={{ __html: svg.replace(/^<\?xml[^>]*>\s*/u, '') }}
            />
            <button type="button" onClick={onDownloadQr}>
              {copy.shareDownloadQr}
            </button>
          </div>
          <div>
            <div className="ed-share-tabs" role="tablist" aria-label={copy.sharePackTitle}>
              {TABS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === item.id}
                  className={tab === item.id ? 'is-on' : undefined}
                  onClick={() => setTab(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <textarea className="ed-share-preview" readOnly value={preview} aria-label={TABS.find((item) => item.id === tab)?.label} />
            <div className="ed-share-copy-row">
              <button type="button" className="ed-share-copy" onClick={onCopy}>
                {copied ? copy.copied : copy.shareCopyTab}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default SharePackModal;
