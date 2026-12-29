import { css } from '@emotion/css';
import { RoutableProps } from 'preact-router';
import { useState } from 'preact/hooks';

import { Switch } from '../../src/Switch';

const wrapper = css`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  margin-top: 1rem;
`;

const valueStyle = css`
  margin-top: 1rem;
`;

// Argument props is required for 'path' attribute in AppRouter.tsx
export function SwitchExample(props: RoutableProps) {
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(false);

  return (
    <div>
      <h3>Component :- Switch</h3>

      <div class={wrapper}>
        <Switch checked={wifi} onChange={setWifi}>Wi-Fi</Switch>
        <Switch checked={bluetooth} onChange={setBluetooth}>Bluetooth</Switch>
        <Switch checked disabled>Airplane mode (disabled, on)</Switch>
        <Switch disabled>Do not disturb (disabled, off)</Switch>
      </div>

      <div class={valueStyle}>
        <span><strong>Wi-Fi</strong>: {wifi ? 'On' : 'Off'} · </span>
        <span><strong>Bluetooth</strong>: {bluetooth ? 'On' : 'Off'}</span>
      </div>
    </div>
  );
}
