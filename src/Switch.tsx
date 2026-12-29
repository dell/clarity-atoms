import { css, cx } from '@emotion/css';
import { ComponentChildren, Ref } from 'preact';
import { forwardRef } from 'preact/compat';
import { useId } from 'preact/hooks';
import type { InputHTMLAttributes } from 'preact';


type NativeInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'class' | 'size' | 'type' | 'checked' | 'onChange' | 'onInput'
>;


export interface SwitchProps extends NativeInputProps {
  class?: string;

  /** Controlled on/off state. */
  checked?: boolean;

  disabled?: boolean;

  /** Label content rendered next to the switch. */
  children?: ComponentChildren;

  /** Fired with the new checked state. */
  onChange?: (checked: boolean, event: Event) => void;
}


const rootStyle = css`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;

  cursor: pointer;
  font-family: inherit;
  font-size: inherit;

  input {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    padding: 0;
    opacity: 0;
    pointer-events: none;
  }

  .ca-switch__track {
    position: relative;
    display: inline-flex;
    flex: 0 0 auto;

    width: 36px;
    height: 20px;
    padding: 2px;

    box-sizing: border-box;
    border-radius: 999px;
    background: var(--ca-border, #CCCCCC);

    transition: background-color 120ms ease-out;
  }

  .ca-switch__thumb {
    width: 16px;
    height: 16px;

    border-radius: 50%;
    background: #FFFFFF;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);

    transition: transform 120ms ease-out;
  }

  &:hover input:not(:disabled) + .ca-switch__track {
    background: var(--ca-border-hover, #B3B3B3);
  }

  input:checked + .ca-switch__track {
    background: var(--ca-primary, #0076CE);
  }

  &:hover input:checked:not(:disabled) + .ca-switch__track {
    background: var(--ca-primary-semilight, #0084E6);
  }

  input:checked + .ca-switch__track .ca-switch__thumb {
    transform: translateX(16px);
  }

  input:focus-visible + .ca-switch__track {
    box-shadow: 0 0 0 2px var(--ca-primary-light, #66B2E8);
  }

  input:disabled + .ca-switch__track {
    background: var(--ca-disabled-light, #E0E0E0);
  }
`;

const disabledRootStyle = css`
  cursor: not-allowed;
  color: var(--ca-disabled, #9E9E9E);
`;

const labelStyle = css`
  line-height: 1;
`;


export const Switch = forwardRef(function Switch(
  props: SwitchProps,
  ref: Ref<HTMLInputElement>,
) {

  const { class: className, checked, disabled, children, id, onChange, ...rest } = props;

  const autoId = useId();
  const fieldId = id ?? autoId;

  const handleChange = (event: Event) => {
    const target = event.currentTarget as HTMLInputElement;
    onChange?.(target.checked, event);
  };

  return (
    <label class={cx('ca-switch', rootStyle, disabled && disabledRootStyle, className)} for={fieldId}>
      <input
        {...rest}
        ref={ref}
        id={fieldId}
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={handleChange}
      />
      <span class="ca-switch__track">
        <span class="ca-switch__thumb" />
      </span>
      {children != null && <span class={labelStyle}>{children}</span>}
    </label>
  );
});
