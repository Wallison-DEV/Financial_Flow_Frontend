import styled from 'styled-components';

export const InputWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 16px;
`;

export const StyledLabel = styled.label`
    font-size: 14px;
    font-weight: 500;
`;

export const StyledInput = styled.input<{ $haserror?: boolean }>`
    padding: 10px 12px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 14px;
    transition: border-color 0.2s;

    ${props => props.$haserror && `
        border-color: #ff4d4f;
    `}

    &:focus {
        outline: none;
        border-color: #007bff;
        box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
    }

    &:disabled {
        background-color: #f5f5f5;
        color: #999;
        cursor: not-allowed;
    }
`;

export const ErrorMessage = styled.span`
    color: #ff4d4f;
    font-size: 12px;
    margin-top: 4px;
`;