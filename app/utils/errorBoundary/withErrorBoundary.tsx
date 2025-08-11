import { ErrorBoundary } from '@/app/components/ErrorBoundary';
import React, { ReactNode } from 'react';

export const DefaultFallback = () => <div>문제가 발생했습니다. 나중에 다시 시도해주세요.</div>;

export function withErrorBoundary<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  fallback?: ReactNode
): React.FC<P> {
  const ComponentWithErrorBoundary = (props: P) => (
    <ErrorBoundary fallback={fallback ?? <DefaultFallback />}>
      <WrappedComponent {...props} />
    </ErrorBoundary>
  );

  ComponentWithErrorBoundary.displayName = `WithErrorBoundary(${
    WrappedComponent.displayName || WrappedComponent.name || 'Component'
  })`;

  return ComponentWithErrorBoundary;
}
