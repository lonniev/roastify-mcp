// The shape of one page's guide. Content files fill it; HowTo.tsx draws it.
// Three parts, always in this order: the idea, the controls, then the agent.

import type { ReactNode } from "react";

export type Step = [control: ReactNode, does: ReactNode];

export interface Using {
  emoji: string;
  heading: string;
  steps: Step[];
}

export interface Guide {
  claim: ReactNode;
  phenomenon: ReactNode;
  facts?: [string, ReactNode][];
  using: Using[];
  agent: {
    lead: ReactNode;
    say: string;
    does: ReactNode;
    tools: string[];
  };
}
