import styled from 'styled-components';

const colors = {
    primary: {
        main: '#FF5F00',
        light: '#FF8C00',
        dark: '#E64A00',
    },
    secondary: {
        main: '#6C757D',
        light: '#ADB5BD',
        dark: '#495057',
    },
    danger: {
        main: '#DC3545',
        light: '#F56464',
        dark: '#C82333',
    },
    text: {
        primary: '#ffffff',
        disabled: '#cccccc',
    },
};

export const ButtonStyle = styled.button<{ variant?: 'primary' | 'secondary' | 'danger' }>`
    width: 100%;
    padding: 0.75rem;
    border: none;
    border-radius: 4px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    margin-top: 1rem;

    ${({ variant = 'primary' }) => {
        const colorSet = colors[variant];
        return `
            background: linear-gradient(135deg, ${colorSet.main} 0%, ${colorSet.light} 100%);
            color: ${colors.text.primary};

            &:hover:not(:disabled) {
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }

            &:active:not(:disabled) {
                transform: translateY(0);
            }

            &:disabled {
                background: linear-gradient(135deg, ${colorSet.light} 0%, ${colorSet.main} 100%);
                color: ${colors.text.disabled};
                cursor: not-allowed;
                opacity: 0.6;
            }
        `;
    }}
`;