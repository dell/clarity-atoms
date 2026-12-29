import { css } from '@emotion/css';
import { RoutableProps } from 'preact-router';
import { useState } from 'preact/hooks';

import { Textarea } from '../../src/Textarea';

const wrapper = css`
  display: grid;
  grid-gap: 1.5rem;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));

  max-width: 760px;
  margin-top: 1rem;
`;

const valueStyle = css`
  margin-top: 1rem;
`;

const MAX = 120;

// Argument props is required for 'path' attribute in AppRouter.tsx
export function TextareaExample(props: RoutableProps) {
  const [bio, setBio] = useState('');
  const [notes, setNotes] = useState('');

  const tooLong = bio.length > MAX;

  return (
    <div>
      <h3>Component :- Textarea</h3>

      <div class={wrapper}>
        <Textarea
          label="Short bio"
          placeholder="Tell us about yourself…"
          value={bio}
          onChange={setBio}
          error={tooLong ? `Keep it under ${MAX} characters` : undefined}
          hint={!tooLong ? `${bio.length}/${MAX}` : undefined}
        />

        <Textarea
          label="Notes (auto-resize)"
          placeholder="Starts small and grows as you type…"
          autoResize
          value={notes}
          onChange={setNotes}
        />

        <Textarea
          label="Disabled"
          disabled
          value={'This field is read-only\nand cannot be edited.'}
        />
      </div>

      <div class={valueStyle}>
        <span><strong>Bio length</strong> :- </span>
        <span>{bio.length}</span>
      </div>
    </div>
  );
}
