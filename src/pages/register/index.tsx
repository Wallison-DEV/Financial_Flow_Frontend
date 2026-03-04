import { LoginBox, LoginContainer, LoginTitle, FormGroup } from "../login/styles";

import Button from "../../components/button";
import InputWrapper from "../../components/input";

export default function RegisterPage() {

    return (
        <LoginContainer>
            <LoginBox>
                <LoginTitle>Register Page</LoginTitle>
                <FormGroup>
                    <InputWrapper label="E-mail"/>
                    <InputWrapper label="Senha"/>
                </FormGroup>
                <p>Já tem uma conta? <a href="/login">Entre</a></p>
                <Button label="Cadastrar" variant="primary" type="submit"/>
            </LoginBox>
        </LoginContainer>
    );
}