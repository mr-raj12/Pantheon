'use client';

import { forwardRef } from 'react';
import Image from 'next/image';
import ComingSoonPage from '../ComingSoon/ComingSoonPage';

interface DevsSectionProps {
  id?: string;
}

const DevsSection = forwardRef<HTMLElement, DevsSectionProps>(
  ({ id = 'devs' }, ref) => {
    return (
      <ComingSoonPage />
    );
  }
);

DevsSection.displayName = 'DevsSection';

export default DevsSection;
