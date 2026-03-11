/**
 * ForwardRef + useImperativeHandle Demo
 *
 * React 17 Features:
 * - React.forwardRef: forward refs from parent to child DOM/components
 * - useImperativeHandle: customize the instance value exposed when using ref
 * - useRef: create refs in parent to access child's imperative API
 *
 * Use case: parent component needs to imperatively control a complex child
 * (focus, scroll, validate, etc.) without lifting all state
 */
import { forwardRef, useImperativeHandle, useRef, useState, useCallback } from 'react';

// forwardRef wraps a component so it can receive a ref from its parent
const SmartInput = forwardRef(function SmartInput(
  { label, placeholder, type = 'text', validate },
  ref // ref forwarded from parent
) {
  const inputRef = useRef(null);
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [isDirty, setIsDirty] = useState(false);

  const runValidation = useCallback((val) => {
    if (validate) {
      const result = validate(val);
      setError(result || '');
      return !result;
    }
    return true;
  }, [validate]);

  // useImperativeHandle: define what gets exposed via the forwarded ref
  // Instead of exposing the raw DOM input, we expose a controlled API
  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current?.focus();
    },
    clear: () => {
      setValue('');
      setError('');
      setIsDirty(false);
    },
    validate: () => {
      setIsDirty(true);
      return runValidation(value);
    },
    getValue: () => value,
    // Expose whether the field has any errors
    hasError: () => !!error,
  }), [value, error, runValidation]);

  const handleChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    if (isDirty) {
      runValidation(newValue);
    }
  };

  const handleBlur = () => {
    setIsDirty(true);
    runValidation(value);
  };

  return (
    <div style={{ marginBottom: 12 }}>
      {label && (
        <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 4, color: 'var(--text-primary)' }}>
          {label}
        </label>
      )}
      <input
        ref={inputRef}
        type={type}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '8px 10px',
          border: `1px solid ${error && isDirty ? '#e53e3e' : 'var(--border)'}`,
          borderRadius: 4,
          fontSize: 13,
          background: 'var(--bg-primary)',
          color: 'var(--text-primary)',
          outline: 'none',
        }}
      />
      {error && isDirty && (
        <p style={{ color: '#e53e3e', fontSize: 12, margin: '4px 0 0' }}>{error}</p>
      )}
    </div>
  );
});

// Parent component demonstrating forwardRef usage
function ForwardRefDemo() {
  // useRef to hold reference to SmartInput's imperative API
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState(null);

  const validateName = useCallback((val) => {
    if (!val.trim()) return 'Name is required';
    if (val.trim().length < 2) return 'Name must be at least 2 characters';
    return '';
  }, []);

  const validateEmail = useCallback((val) => {
    if (!val.trim()) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Invalid email format';
    return '';
  }, []);

  const handleSubmit = () => {
    // Imperatively trigger validation on both fields via refs
    const nameValid = nameRef.current?.validate();
    const emailValid = emailRef.current?.validate();

    if (nameValid && emailValid) {
      setFormData({
        name: nameRef.current?.getValue(),
        email: emailRef.current?.getValue(),
      });
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    // Imperatively clear both fields
    nameRef.current?.clear();
    emailRef.current?.clear();
    setSubmitted(false);
    setFormData(null);
    // Focus first field
    nameRef.current?.focus();
  };

  return (
    <div>
      {submitted && formData ? (
        <div style={{ background: '#dcfce7', border: '1px solid #86efac', borderRadius: 6, padding: 12, marginBottom: 12 }}>
          <p style={{ margin: 0, color: '#14532d', fontSize: 13 }}>
            Submitted: <strong>{formData.name}</strong> ({formData.email})
          </p>
        </div>
      ) : null}

      <SmartInput
        ref={nameRef}
        label="Full Name"
        placeholder="John Doe"
        validate={validateName}
      />
      <SmartInput
        ref={emailRef}
        label="Email Address"
        placeholder="john@example.com"
        type="email"
        validate={validateEmail}
      />

      <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
        <button className="btn btn-primary" onClick={handleSubmit}>
          Submit
        </button>
        <button className="btn btn-secondary" onClick={handleReset}>
          Reset
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => nameRef.current?.focus()}
          style={{ fontSize: 12 }}
        >
          Focus Name
        </button>
      </div>
    </div>
  );
}

export default ForwardRefDemo;
