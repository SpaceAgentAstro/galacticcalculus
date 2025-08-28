declare module 'react-katex' {
  import * as React from 'react';
  export const InlineMath: React.ComponentType<{ children?: string; math?: string; errorColor?: string; renderError?: (err: Error) => React.ReactNode }>;
  export const BlockMath: React.ComponentType<{ children?: string; math?: string; errorColor?: string; renderError?: (err: Error) => React.ReactNode }>;
  export default any;
}
