import { css } from '@emotion/css';
import { RoutableProps } from 'preact-router';
import { useState } from 'preact/hooks';

import { TextField } from '../../src/TextField';
import { SVGIcon } from '../../src/icons/SVGIcon';

const wrapper = css`
  display: grid;
  grid-gap: 1.5rem;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));

  max-width: 720px;
  margin-top: 1rem;
`;

const valueStyle = css`
  margin-top: 1rem;
`;

const iconStyle = css`
  width: 1rem;
  height: 1rem;
`;

// Argument props is required for 'path' attribute in AppRouter.tsx
export function TextFieldExample(props: RoutableProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const emailInvalid = email.length > 0 && !email.includes('@');

  return (
    <div>
      <h3>Component :- TextField</h3>

      <div class={wrapper}>
        <TextField
          label="Full name"
          placeholder="Jane Doe"
          value={name}
          onChange={setName}
        />

        <TextField
          label="Email"
          type="email"
          required
          placeholder="you@dell.com"
          value={email}
          onChange={setEmail}
          error={emailInvalid ? 'Enter a valid email address' : undefined}
          hint={!emailInvalid ? 'We will never share your email.' : undefined}
        />

        <TextField
          label="Search"
          placeholder="Search…"
          prefix={<SVGIcon name="chevThick" class={iconStyle} />}
        />

        <TextField
          label="Amount"
          placeholder="0.00"
          suffix="USD"
        />

        <TextField
          label="Compact"
          compact
          placeholder="Smaller height"
        />

        <TextField
          label="Disabled"
          disabled
          value="Cannot edit"
        />
      </div>

      <div class={valueStyle}>
        <span><strong>Name</strong> :- </span>
        <span>{name || '—'}</span>
      </div>
    </div>
  );
}
