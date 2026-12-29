import { css } from '@emotion/css';
import { RoutableProps } from 'preact-router';
import { useState } from 'preact/hooks';

import { Spinner } from '../../src/Spinner';
import { Button } from '../../src/Button';

const row = css`
  display: flex;
  align-items: center;
  gap: 2rem;

  margin-top: 1rem;
`;

const item = css`
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;

  font-size: 0.8125rem;
`;

const inkStyle = css`
  color: #7B4FC0;
`;

const loadRow = css`
  display: flex;
  align-items: center;
  gap: 1rem;

  margin-top: 2rem;
`;

// Argument props is required for 'path' attribute in AppRouter.tsx
export function SpinnerExample(props: RoutableProps) {
  const [loading, setLoading] = useState(false);

  const load = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div>
      <h3>Component :- Spinner</h3>

      <div class={row}>
        <span class={item}><Spinner size="small" /> small</span>
        <span class={item}><Spinner size="medium" /> medium</span>
        <span class={item}><Spinner size="large" /> large</span>
        <span class={item}><Spinner size={64} class={inkStyle} /> custom</span>
      </div>

      <div class={loadRow}>
        <Button variant="solid" onClick={load} disabled={loading}>
          {loading ? 'Loading…' : 'Start task'}
        </Button>
        {loading && <Spinner size="small" label="Running task" />}
      </div>
    </div>
  );
}
