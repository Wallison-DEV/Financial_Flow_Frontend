import React from 'react';
import { ButtonStyle } from './styles';

interface ButtonProps {
    label: string;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
    variant?: 'primary' | 'secondary' | 'danger';
    disabled?: boolean;
    children?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
    label,
    onClick,
    type = 'button',
    variant = 'primary',
    disabled = false,
    children,
}) => {
    return (
        <ButtonStyle
            type={type}
            onClick={onClick}
            disabled={disabled}
            variant={variant}
        >
            {children || label}
        </ButtonStyle>
    );
};

export default Button;