import { useNavigate } from "react-router-dom"
import { Theme } from "../../components/Theme"
import * as C from "./styles"
import { useForm, FormActions } from "../../contexts/FormContext"
import { ChangeEvent, useEffect } from "react"

export const FormStep1 = () => {
    const navigate = useNavigate()
    const { state, dispatch } = useForm();
    const handleNextStep = () => {
        if(state.name !== ""){
            navigate("/step2")
        } else {
            alert("Preencha o Dados.")
        }
    }
    const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
        dispatch({
            type: FormActions.setName,
            payload: e.target.value
        })
    }

    useEffect(() => {
         dispatch({
            type: FormActions.setCurrentStep,
            payload: 1
        })
    }, [])
    return(
        <Theme>
            <C.Container>
                <p>Passo 1/3</p>
                <h1>Vamos começar com seu nome</h1>
                <p>Preencha o campo abaxio com seu nome completo</p>

                <hr />

                <label >
                    Seu nome completo
                    <input type="text" autoFocus value={state.name} onChange={handleNameChange}/>
                </label>
                <button onClick={handleNextStep}>Próximo</button>
            </C.Container>
        </Theme>
    )
}