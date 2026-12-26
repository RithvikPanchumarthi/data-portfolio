import { useEffect } from 'react';
import { listEditions } from './registry.js';
import { useCompanyEdition } from '../hooks/useCompanyEdition.jsx';
import {
  DEFAULT_DOCUMENT_TITLE,
  DEFAULT_META_DESCRIPTION,
  applyDocumentMeta,
  directoryDocumentTitle,
  directoryMetaDescription,
  editionDocumentTitle,
  editionMetaDescription,
} from './sharePack.js';

const EditionDocumentMeta = () => {
  const { kind, meta, editions } = useCompanyEdition();
  const count = editions?.length || listEditions().length;

  useEffect(() => {
    if (kind === 'edition' && meta) {
      applyDocumentMeta({
        title: editionDocumentTitle(meta),
        description: editionMetaDescription(meta),
        noindex: true,
      });
    } else if (kind === 'directory' || kind === 'unknown') {
      applyDocumentMeta({
        title: directoryDocumentTitle(count),
        description: directoryMetaDescription(count),
        noindex: true,
      });
    } else {
      applyDocumentMeta({
        title: DEFAULT_DOCUMENT_TITLE,
        description: DEFAULT_META_DESCRIPTION,
      });
    }
  }, [kind, meta, count]);

  return null;
};

export default EditionDocumentMeta;
