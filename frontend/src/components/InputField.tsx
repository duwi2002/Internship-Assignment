import React, { useState } from 'react';
import { Eye, EyeOff, LucideIcon } from 'lucide-react';
import styles from './InputField.module.css';

interface InputFieldProps {
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon: LucideIcon;
  id: string;
}

const InputField: React.FC<InputFieldProps> = ({ type, placeholder, value, onChange, icon: Icon, id }) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';

  const togglePassword = () => setShowPassword(!showPassword);

  return (
    <div className={styles.inputWrapper}>
      <span className={styles.icon}><Icon size={20} strokeWidth={1.5} /></span>
      <input
        id={id}
        type={isPassword ? (showPassword ? 'text' : 'password') : type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={styles.input}
      />
      {isPassword && (
        <button type="button" className={styles.eyeBtn} onClick={togglePassword}>
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      )}
    </div>
  );
};

export default InputField;
