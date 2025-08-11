'use client';

import React, { useState, useRef } from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import { ServerStyleSheet, StyleSheetManager } from 'styled-components';

export default function StyledComponentsRegistry({ children }: { children: React.ReactNode }) {
  const [sheet] = useState(() => new ServerStyleSheet());
  // seal 여부를 ref로 관리
  const sealedRef = useRef(false);

  useServerInsertedHTML(() => {
    if (sealedRef.current) return null;

    try {
      const styles = sheet.getStyleElement();
      return <>{styles}</>;
    } finally {
      sheet.seal();
      sealedRef.current = true;
    }
  });

  if (typeof window !== 'undefined') return <>{children}</>;

  return <StyleSheetManager sheet={sheet.instance}>{children}</StyleSheetManager>;
}
