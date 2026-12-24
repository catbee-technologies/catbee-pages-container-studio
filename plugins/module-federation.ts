import type { Plugin } from '@docusaurus/types';
import { ModuleFederationPlugin } from '@module-federation/enhanced/webpack';
import { createSharedDependencies } from '@catbee-internal/shared-pages/federation';
import pkg from '../package.json';

export default function moduleFederationPlugin(): Plugin {
  return {
    name: 'catbee-container-studio-federation',
    configureWebpack(_config, isServer) {
      if (isServer) {
        return {};
      }
      return {
        optimization: { runtimeChunk: false },
        plugins: [
          new ModuleFederationPlugin({
            name: 'containerStudio',
            experiments: { asyncStartup: true },
            filename: 'remoteEntry.js',
            exposes: {
              './LatestRelease': './src/components/LatestRelease.tsx'
            },
            shareStrategy: 'loaded-first',
            shared: createSharedDependencies(pkg.dependencies)
          })
        ]
      };
    }
  };
}
