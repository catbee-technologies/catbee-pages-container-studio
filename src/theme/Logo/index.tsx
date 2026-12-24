import React from 'react';
import { useLocation } from '@docusaurus/router';
import Logo from '@theme-original/Logo';
import type { Props } from '@theme/Logo';

export default function SiteLogo(props: Props) {
  const { pathname } = useLocation();
  const studioDocs = /^\/catbee-container-studio\/docs(?:\/|$)/.test(pathname);
  const link = studioDocs
    ? { to: '/catbee-container-studio/' }
    : { to: 'pathname:///', autoAddBaseUrl: false, target: '_self' };
  return <Logo {...props} {...link} />;
}
