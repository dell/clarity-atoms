import { css, cx, keyframes } from '@emotion/css';
import type { HTMLAttributes } from 'preact';


export type SpinnerSize = 'small' | 'medium' | 'large';


type NativeSpanProps = Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'size'>;


export interface SpinnerProps extends NativeSpanProps {
  class?: string;

  /** Diameter in pixels, or a named size. Defaults to `'medium'`. */
  size?: SpinnerSize | number;

  /** Accessible label announced by screen readers. Defaults to `'Loading'`. */
  label?: string;
}


const sizeMap: Record<SpinnerSize, number> = {
  small: 16,
  medium: 24,
  large: 40,
};


const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;


const rootStyle = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  color: var(--ca-primary, #0076CE);
  line-height: 0;
`;

const svgStyle = css`
  animation: ${spin} 750ms linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation-duration: 2000ms;
  }
`;

const trackStyle = css`
  opacity: 0.2;
`;

const indicatorStyle = css`
  stroke-linecap: round;
`;

const srOnlyStyle = css`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;


export function Spinner(props: SpinnerProps) {

  const { class: className, size = 'medium', label = 'Loading', ...rest } = props;

  const dimension = typeof size === 'number' ? size : sizeMap[size];

  return (
    <span
      {...rest}
      class={cx('ca-spinner', rootStyle, className)}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <svg
        class={svgStyle}
        width={dimension}
        height={dimension}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle
          class={trackStyle}
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          stroke-width="2.5"
        />
        <circle
          class={indicatorStyle}
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          stroke-width="2.5"
          pathLength={100}
          stroke-dasharray="25 75"
        />
      </svg>
      <span class={srOnlyStyle}>{label}</span>
    </span>
  );
}
