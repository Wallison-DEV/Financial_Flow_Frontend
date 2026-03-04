import { LoginBox, LoginContainer, LoginTitle, FormGroup } from "./styles";

import Button from "../../components/button";
import InputWrapper from "../../components/input";

export default function LoginPage() {

    return (
        <LoginContainer>
            <LoginBox>
                <LoginTitle>Login Page</LoginTitle>
                <FormGroup>
                    <InputWrapper label="E-mail"/>
                    <InputWrapper label="Senha"/>
                </FormGroup>
                <p>Não tem uma conta? <a href="/register">Cadastre-se</a></p>
                <Button label="Entrar" variant="primary" type="submit"/>
            </LoginBox>
        </LoginContainer>
    );
}