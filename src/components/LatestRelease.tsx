import React from 'react';
import { ContainerStudioConfig } from '../config';

export default function LatestRelease() {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.35rem 0.75rem',
        borderRadius: '999px',
        border: '1px solid rgba(139, 92, 246, 0.35)',
        background: 'rgba(139, 92, 246, 0.1)',
        fontSize: '0.85rem'
      }}
    >
      <span>CatBee Container Studio</span>
      <strong>{ContainerStudioConfig.DEFAULT_VERSION}</strong>
    </div>
  );
}
