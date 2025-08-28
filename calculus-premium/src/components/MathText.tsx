"use client";
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';

export function MathInline({ children }: { children: string }) {
  return <InlineMath>{children}</InlineMath>;
}

export function MathBlock({ children }: { children: string }) {
  return (
    <div className="my-2">
      <BlockMath>{children}</BlockMath>
    </div>
  );
}

