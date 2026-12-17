import type { MockupKey } from '../../data/portfolio';
import { EnglishPlatformMockup } from './EnglishPlatformMockup';
import { JeevanKaushalMockup } from './JeevanKaushalMockup';
import { AuraStickMockup } from './AuraStickMockup';
import { FrameVerseMockup } from './FrameVerseMockup';
import { AutomationGenAIMockup } from './AutomationGenAIMockup';

interface MockupRendererProps {
  mockupKey: MockupKey;
  compact?: boolean;
}

export function MockupRenderer({ mockupKey, compact = false }: MockupRendererProps) {
  switch (mockupKey) {
    case 'english-platform':
      return <EnglishPlatformMockup compact={compact} />;
    case 'jeevan-kaushal':
      return <JeevanKaushalMockup compact={compact} />;
    case 'aura-stick':
      return <AuraStickMockup compact={compact} />;
    case 'frameverse':
      return <FrameVerseMockup compact={compact} />;
    case 'automation-genai':
      return <AutomationGenAIMockup compact={compact} />;
  }
}
