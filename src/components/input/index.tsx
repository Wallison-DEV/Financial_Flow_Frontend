import type { InputHTMLAttributes } from 'react';
import {InputWrapper, StyledLabel, StyledInput, ErrorMessage} from './styles';
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const Input = ({ label, error, ...props }: InputProps) => {
    return (
        <InputWrapper>
            {label && <StyledLabel htmlFor={props.id}>{label}</StyledLabel>}
            <StyledInput $haserror={!!error} {...props} />
            {error && <ErrorMessage>{error}</ErrorMessage>}
        </InputWrapper>
    );
};

export default Input;