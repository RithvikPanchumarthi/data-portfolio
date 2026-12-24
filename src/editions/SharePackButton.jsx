import React, { Suspense, lazy, useState } from 'react';
import { portfolioData } from '../data/portfolioData.js';

const SharePackModal = lazy(() => import('./SharePackModal.jsx'));
const copy = portfolioData.site.editions;

export const SharePackButton = ({ meta, className = 'ed-share-trigger' }) => {
  const [open, setOpen] = useState(false);
  if (!meta?.slug) return null;
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {copy.sharePack}
      </button>
      {open ? (
        <Suspense fallback={null}>
          <SharePackModal meta={meta} onClose={() => setOpen(false)} />
        </Suspense>
      ) : null}
    </>
  );
};

export default SharePackButton;
