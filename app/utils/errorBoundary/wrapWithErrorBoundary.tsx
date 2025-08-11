'use client';

import React, { ReactNode, isValidElement, cloneElement } from 'react';
import { withErrorBoundary } from './withErrorBoundary';

export function wrapChildrenWithErrorBoundary(children: ReactNode, fallback?: ReactNode): ReactNode {
  if (Array.isArray(children)) {
    return children.map((child) => wrapChildrenWithErrorBoundary(child, fallback));
  }

  if (isValidElement(children)) {
    const Wrapped = withErrorBoundary(() => cloneElement(children), fallback);
    return <Wrapped />;
  }

  return children;
}
