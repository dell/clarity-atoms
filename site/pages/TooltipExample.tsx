import { css } from '@emotion/css';
import { RoutableProps } from 'preact-router';

import { Tooltip } from '../../src/Tooltip';
import { Button } from '../../src/Button';

const row = css`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem;

  margin-top: 1rem;
`;

const linkStyle = css`
  text-decoration: underline dotted;
  cursor: help;
`;

// Argument props is required for 'path' attribute in AppRouter.tsx
export function TooltipExample(props: RoutableProps) {
  return (
    <div>
      <h3>Component :- Tooltip</h3>

      <div class={row}>
        <Tooltip content="Placed on top (default)">
          <Button variant="outline">Top</Button>
        </Tooltip>

        <Tooltip content="Placed on the bottom" placement="bottom">
          <Button variant="outline">Bottom</Button>
        </Tooltip>

        <Tooltip content="Placed on the left" placement="left">
          <Button variant="outline">Left</Button>
        </Tooltip>

        <Tooltip content="Placed on the right" placement="right">
          <Button variant="outline">Right</Button>
        </Tooltip>
      </div>

      <div class={row}>
        <Tooltip content="Tooltips work on any focusable element and dismiss on Escape.">
          <a href="#" class={linkStyle}>Hover or focus me</a>
        </Tooltip>
      </div>
    </div>
  );
}
