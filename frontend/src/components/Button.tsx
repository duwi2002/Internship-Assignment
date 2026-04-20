import React from 'react';
import styles from './Button.module.css';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'apple' | 'google' | 'guest';
  type?: 'button' | 'submit';
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ children, onClick, variant = 'primary', type = 'button', icon }) => {
  return (
    <button 
      className={`${styles.button} ${styles[variant]}`} 
      onClick={onClick}
      type={type}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
