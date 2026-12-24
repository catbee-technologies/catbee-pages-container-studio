import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import OriginalAnchor from '@theme-original/MDXComponents/A';
import type { Props } from '@theme/MDXComponents/A';

export default function DocumentAnchor(props: Props) {
  const {
    siteConfig: { baseUrl }
  } = useDocusaurusContext();
  const { href } = props;
  if (href?.startsWith('/') && !href.startsWith('//') && !href.startsWith(baseUrl)) {
    // Keep cross-app absolute paths outside this app's base URL.
    // eslint-disable-next-line @docusaurus/no-html-links
    return <a {...props}>{props.children}</a>;
  }
  return <OriginalAnchor {...props} />;
}
