import { Link, useNavigate } from "react-router-dom"
import { Theme } from "../../components/Theme"
import * as C from "./styles"
import { useForm, FormActions } from "../../contexts/FormContext"
import { useEffect } from "react"

export const FormStep4 = () => {
    const navigate = useNavigate()
    const { state, dispatch } = useForm();
    const handleNextStep = () => {
        if(state.github.trim() !== "" && state.email.trim() !== ""){
            console.log(state)
        } else{
            navigate("/step3")
        }
    }
    
     useEffect(() => {
        if(state.name === "") {
            navigate("/")
        } else {
            dispatch({
                type: FormActions.setCurrentStep,
                payload: 4
            })
        }
    }, [])
    return(
        <Theme>
            <C.Container>
                <p>Passo Final</p>
                <h1>Ok {state.name}, confira se está certo</h1>
                <p>Nome</p>
                <h5>{state.name}</h5>
                <p>Nível de Profissão</p>
                {state.level === 0 && 
                   <h5>Nivel iniciante de Programação</h5>                             
                }
                {state.level === 1 && 
                    <h5>Nivel Avançado de Programação</h5>
                }
                <p>email</p>
                <h5>{state.email}</h5>
                <p>github</p>
                <h5>{state.github}</h5>
                <Link to={"/step3"} className="backButton">Voltar</Link>
                <button onClick={handleNextStep}>Finalizar</button>
            </C.Container>
        </Theme>
    )
}