import React from 'react';
import styles from './InputField.module.css';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  success?: string;
  required?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  error,
  success,
  required,
  className = '',
  id,
  ...rest
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const status = error ? 'error' : success ? 'success' : '';

  return (
    <div className={`${styles.container} ${styles[status]}`}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
          {required && <span className={styles.required}> *</span>}
        </label>
      )}
      <input
        id={inputId}
        className={`${styles.input} ${className}`}
        {...rest}
      />
      {error && <p className={styles.message}>{error}</p>}
      {success && <p className={styles.message}>{success}</p>}
    </div>
  );
};

export default InputField;