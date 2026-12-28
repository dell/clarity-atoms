import { css, cx } from '@emotion/css';
import { ComponentChildren, Ref } from 'preact';
import { forwardRef } from 'preact/compat';
import { useId } from 'preact/hooks';
import type { InputHTMLAttributes } from 'preact';


type NativeInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'class' | 'size' | 'prefix' | 'value' | 'onChange' | 'onInput' | 'label'
>;


export interface TextFieldProps extends NativeInputProps {
  class?: string;

  /** Visible field label. Associated with the input for accessibility. */
  label?: ComponentChildren;

  /** Controlled value. */
  value?: string;

  placeholder?: string;
  disabled?: boolean;
  required?: boolean;

  /** Render the field in its error state. Implied when `error` is set. */
  invalid?: boolean;
  /** Error message shown below the field (sets the error state + aria-invalid). */
  error?: ComponentChildren;
  /** Helper text shown below the field when there is no error. */
  hint?: ComponentChildren;

  /** Use the compact (shorter) height. */
  compact?: boolean;

  /** Content rendered inside the field, before the input (e.g. an icon). */
  prefix?: ComponentChildren;
  /** Content rendered inside the field, after the input (e.g. an icon or unit). */
  suffix?: ComponentChildren;

  /** Fired on every input with the current value. */
  onChange?: (value: string, event: Event) => void;
}


const rootStyle = css`
  display: inline-flex;
  flex-direction: column;

  font-family: inherit;
  font-size: inherit;
`;

const labelStyle = css`
  margin-bottom: 0.375rem;

  font-size: 0.8125rem;
  line-height: 1;
  color: inherit;
`;

const requiredStyle = css`
  margin-left: 0.125rem;
  color: var(--ca-error, #D13438);
`;

const fieldStyle = css`
  display: inline-flex;
  align-items: center;

  height: 36px;
  padding: 0 0.75rem;

  background: #FFFFFF;
  border: 1px solid var(--ca-border, #CCCCCC);
  border-radius: 0.2rem;

  transition: border-color 120ms ease-out, box-shadow 120ms ease-out;

  &:hover {
    border-color: var(--ca-border-hover, #B3B3B3);
  }

  &:focus-within {
    border-color: var(--ca-primary, #0076CE);
    box-shadow: 0 0 0 1px var(--ca-primary, #0076CE);
  }
`;

const compactStyle = css`
  height: 24px;
`;

const invalidStyle = css`
  border-color: var(--ca-error, #D13438);

  &:hover {
    border-color: var(--ca-error, #D13438);
  }

  &:focus-within {
    border-color: var(--ca-error, #D13438);
    box-shadow: 0 0 0 1px var(--ca-error, #D13438);
  }
`;

const disabledStyle = css`
  background: var(--ca-disabled-light, #F2F2F2);
  border-color: var(--ca-border-secondary, #E0E0E0);
  cursor: not-allowed;
`;

const inputStyle = css`
  flex: 1 1 auto;
  min-width: 0;

  padding: 0;
  border: none;
  outline: none;
  background: transparent;

  font-family: inherit;
  font-size: inherit;
  color: inherit;

  &::placeholder {
    color: var(--ca-disabled, #9E9E9E);
  }

  &:disabled {
    color: var(--ca-disabled, #9E9E9E);
    cursor: not-allowed;
  }
`;

const affixStyle = css`
  display: inline-flex;
  align-items: center;

  color: var(--ca-disabled, #9E9E9E);

  &:first-child {
    margin-right: 0.5rem;
  }

  &:last-child {
    margin-left: 0.5rem;
  }
`;

const messageStyle = css`
  margin-top: 0.375rem;

  font-size: 0.75rem;
  line-height: 1.2;
`;

const hintMessageStyle = css`
  color: var(--ca-disabled, #9E9E9E);
`;

const errorMessageStyle = css`
  color: var(--ca-error, #D13438);
`;


export const TextField = forwardRef(function TextField(
  props: TextFieldProps,
  ref: Ref<HTMLInputElement>,
) {

  const {
    class: className,
    label,
    value,
    placeholder,
    disabled,
    required,
    invalid,
    error,
    hint,
    compact,
    prefix,
    suffix,
    id,
    onChange,
    ...rest
  } = props;

  const autoId = useId();
  const fieldId = id ?? autoId;
  const messageId = `${fieldId}-message`;

  const hasError = Boolean(invalid || error);
  const message = error ?? hint;

  const fieldClasses = cx(
    fieldStyle,
    compact && compactStyle,
    hasError && invalidStyle,
    disabled && disabledStyle,
  );

  const handleInput = (event: Event) => {
    const target = event.currentTarget as HTMLInputElement;
    onChange?.(target.value, event);
  };

  return (
    <div class={cx('ca-textfield', rootStyle, className)}>
      {label != null && (
        <label class={labelStyle} for={fieldId}>
          {label}
          {required && <span class={requiredStyle} aria-hidden="true">*</span>}
        </label>
      )}

      <div class={fieldClasses}>
        {prefix != null && <span class={affixStyle}>{prefix}</span>}

        <input
          {...rest}
          ref={ref}
          id={fieldId}
          class={inputStyle}
          type={rest.type ?? 'text'}
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          aria-invalid={hasError || undefined}
          aria-describedby={message != null ? messageId : undefined}
          onInput={handleInput}
        />

        {suffix != null && <span class={affixStyle}>{suffix}</span>}
      </div>

      {message != null && (
        <div id={messageId} class={cx(messageStyle, hasError ? errorMessageStyle : hintMessageStyle)}>
          {message}
        </div>
      )}
    </div>
  );
});
