import { Link, type LinkProps } from 'react-router-dom';

import { usePageTransition } from '@/hooks/use-page-transition';

export function PageLink(props: LinkProps) {
  const viewTransition = usePageTransition();
  return <Link {...props} viewTransition={viewTransition} />;
}
