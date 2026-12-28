import { css, cx } from '@emotion/css';
import { ComponentChildren, Ref } from 'preact';
import { forwardRef } from 'preact/compat';
import { useId, useLayoutEffect, useRef } from 'preact/hooks';
import type { TextareaHTMLAttributes } from 'preact';


type NativeTextareaProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'class' | 'value' | 'onChange' | 'onInput' | 'label' | 'rows'
>;


export interface TextareaProps extends NativeTextareaProps {
  class?: string;

  /** Visible field label. Associated with the textarea for accessibility. */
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

  /** Number of visible text rows (initial height). Defaults to 3. */
  rows?: number;

  /** Grow the textarea height to fit its content instead of scrolling. */
  autoResize?: boolean;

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
  display: flex;

  padding: 0.5rem 0.75rem;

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

const textareaStyle = css`
  flex: 1 1 auto;
  min-width: 0;
  width: 100%;

  padding: 0;
  border: none;
  outline: none;
  background: transparent;
  resize: vertical;

  font-family: inherit;
  font-size: inherit;
  line-height: 1.4;
  color: inherit;

  &::placeholder {
    color: var(--ca-disabled, #9E9E9E);
  }

  &:disabled {
    color: var(--ca-disabled, #9E9E9E);
    cursor: not-allowed;
  }
`;

const autoResizeStyle = css`
  resize: none;
  overflow: hidden;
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


export const Textarea = forwardRef(function Textarea(
  props: TextareaProps,
  ref: Ref<HTMLTextAreaElement>,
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
    rows = 3,
    autoResize,
    id,
    onChange,
    ...rest
  } = props;

  const innerRef = useRef<HTMLTextAreaElement | null>(null);

  const autoId = useId();
  const fieldId = id ?? autoId;
  const messageId = `${fieldId}-message`;

  const hasError = Boolean(invalid || error);
  const message = error ?? hint;

  const setRefs = (el: HTMLTextAreaElement | null) => {
    innerRef.current = el;
    if (typeof ref === 'function') {
      ref(el);
    } else if (ref) {
      (ref as { current: HTMLTextAreaElement | null }).current = el;
    }
  };

  const resize = () => {
    const el = innerRef.current;
    if (autoResize && el) {
      el.style.height = 'auto';
      el.style.height = `${el.scrollHeight}px`;
    }
  };

  // Resize on mount and whenever the value or mode changes.
  useLayoutEffect(resize, [value, autoResize]);

  const fieldClasses = cx(
    fieldStyle,
    hasError && invalidStyle,
    disabled && disabledStyle,
  );

  const handleInput = (event: Event) => {
    const target = event.currentTarget as HTMLTextAreaElement;
    onChange?.(target.value, event);
    resize();
  };

  return (
    <div class={cx('ca-textarea', rootStyle, className)}>
      {label != null && (
        <label class={labelStyle} for={fieldId}>
          {label}
          {required && <span class={requiredStyle} aria-hidden="true">*</span>}
        </label>
      )}

      <div class={fieldClasses}>
        <textarea
          {...rest}
          ref={setRefs}
          id={fieldId}
          class={cx(textareaStyle, autoResize && autoResizeStyle)}
          rows={rows}
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          aria-invalid={hasError || undefined}
          aria-describedby={message != null ? messageId : undefined}
          onInput={handleInput}
        />
      </div>

      {message != null && (
        <div id={messageId} class={cx(messageStyle, hasError ? errorMessageStyle : hintMessageStyle)}>
          {message}
        </div>
      )}
    </div>
  );
});
