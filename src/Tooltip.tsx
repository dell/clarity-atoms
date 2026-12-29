import { css, cx } from '@emotion/css';
import { cloneElement, ComponentChildren, VNode } from 'preact';
import { useId, useLayoutEffect, useRef, useState } from 'preact/hooks';

import { PortalIntoBody } from './portal/PortalIntoBody';


export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';


export interface TooltipProps {
  class?: string;

  /** The tooltip text / content shown on hover or focus. */
  content: ComponentChildren;

  /** Side of the trigger to place the tooltip on. Defaults to `'top'`. */
  placement?: TooltipPlacement;

  /** Delay in milliseconds before the tooltip appears. Defaults to `100`. */
  delay?: number;

  /** Disable the tooltip (the trigger renders without it). */
  disabled?: boolean;

  /** A single interactive element that triggers the tooltip. */
  children: VNode<any>;
}


const GAP = 8;


const tooltipStyle = css`
  position: fixed;
  z-index: 1;

  max-width: 16rem;
  padding: 0.25rem 0.5rem;

  background: #262626;
  color: #FFFFFF;
  border-radius: 0.2rem;

  font-size: 0.75rem;
  line-height: 1.35;

  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
  pointer-events: none;
`;


function place(
  placement: TooltipPlacement,
  anchor: DOMRect,
  tip: DOMRect,
): { top: number; left: number } {

  let top: number;
  let left: number;

  switch (placement) {
    case 'bottom':
      top = anchor.bottom + GAP;
      left = anchor.left + anchor.width / 2 - tip.width / 2;
      break;
    case 'left':
      top = anchor.top + anchor.height / 2 - tip.height / 2;
      left = anchor.left - tip.width - GAP;
      break;
    case 'right':
      top = anchor.top + anchor.height / 2 - tip.height / 2;
      left = anchor.right + GAP;
      break;
    case 'top':
    default:
      top = anchor.top - tip.height - GAP;
      left = anchor.left + anchor.width / 2 - tip.width / 2;
      break;
  }

  // Keep within the viewport with a small margin.
  const margin = 4;
  left = Math.max(margin, Math.min(left, window.innerWidth - tip.width - margin));
  top = Math.max(margin, Math.min(top, window.innerHeight - tip.height - margin));

  return { top, left };
}


export function Tooltip(props: TooltipProps) {

  const { class: className, content, placement = 'top', delay = 100, disabled, children } = props;

  const tooltipId = useId();

  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(null);

  const anchorRef = useRef<HTMLSpanElement | null>(null);
  const tipRef = useRef<HTMLDivElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => {
    if (disabled) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), delay);
  };

  const hide = () => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(false);
    setCoords(null);
  };

  // Measure and position once the tooltip is in the DOM.
  useLayoutEffect(() => {
    if (!open) return;
    const anchor = anchorRef.current;
    const tip = tipRef.current;
    if (!anchor || !tip) return;

    setCoords(place(placement, anchor.getBoundingClientRect(), tip.getBoundingClientRect()));
  }, [open, placement, content]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      hide();
    }
  };

  const describedChild = (open && !disabled)
    ? cloneElement(children, { 'aria-describedby': tooltipId })
    : children;

  return (
    <span
      ref={anchorRef}
      class={cx('ca-tooltip-anchor', css`display: inline-flex;`)}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocusIn={show}
      onFocusOut={hide}
      onKeyDown={onKeyDown}
    >
      {describedChild}

      {open && !disabled && (
        <PortalIntoBody>
          <div
            ref={tipRef}
            id={tooltipId}
            role="tooltip"
            class={cx('ca-tooltip', tooltipStyle, className)}
            style={{
              top: `${coords?.top ?? 0}px`,
              left: `${coords?.left ?? 0}px`,
              visibility: coords ? 'visible' : 'hidden',
            }}
          >
            {content}
          </div>
        </PortalIntoBody>
      )}
    </span>
  );
}
