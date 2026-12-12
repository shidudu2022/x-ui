import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { CopyButton } from './CopyButton'

const DEFAULT_MAX_HEIGHT = 320
/** Short install / one-liner commands */
const COMPACT_MAX_HEIGHT = '4.8em'

function resolveMaxHeight(
  maxHeight: number | string | undefined,
  compact: boolean,
): string {
  if (maxHeight != null) {
    return typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight
  }
  return compact ? COMPACT_MAX_HEIGHT : `${DEFAULT_MAX_HEIGHT}px`
}

export function CodeBlock({
  code,
  language,
  title,
  className,
  compact,
  maxHeight,
  onCopied,
  onCopyFailed,
}: {
  code: string
  language?: string
  title?: ReactNode
  className?: string
  /** Denser padding + wrap long one-liners (install commands). */
  compact?: boolean
  /**
   * Cap pre height; content shorter than this shrinks (auto height).
   * Overflow scrolls. Number = px. Default 320; compact default 4.8em.
   */
  maxHeight?: number | string
  onCopied?: () => void
  onCopyFailed?: () => void
}) {
  const preStyle: CSSProperties = {
    maxHeight: resolveMaxHeight(maxHeight, Boolean(compact)),
  }

  return (
    <div className={cn('code-block', compact && 'is-compact', className)}>
      <div className="code-block-bar">
        <span className="code-block-meta">
          {title ?? language ?? 'code'}
        </span>
        <CopyButton value={code} onCopied={onCopied} onFailed={onCopyFailed} />
      </div>
      <pre className="code-block-pre" style={preStyle}>
        <code>{code}</code>
      </pre>
    </div>
  )
}
