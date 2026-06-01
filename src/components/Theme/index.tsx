
import * as C from "./styles"
import { FormProviderProps } from "../../types/PropsForm"
import { Header } from "../Header"
import { SidebarItem } from "../../pages/SideBarItem"
import { useForm } from "../../contexts/FormContext"

export const Theme = ({children}:FormProviderProps) => {
    const { state } = useForm()
    return(
        <C.Container>
            <C.Area>
                <Header />
                <C.Steps>
                    <C.Sidebar>
                      <SidebarItem 
                        title="Pessoal"
                        description="Se identifique"
                        icon="profile"
                        path="/"
                        active={state.currentStep === 1}
                        />  
                      <SidebarItem 
                        title="Profissional"
                        description="Seu nível"
                        icon="book"
                        path="/step2"
                        
                        active={state.currentStep === 2}
                        />  
                      <SidebarItem 
                        title="Contatos"
                        description="Como te achar"
                        icon="mail"
                        path="/step3"
                        active={state.currentStep === 3}
                      />  
                      <SidebarItem 
                        title="Finalização"
                        description="Pedido Final"
                        icon="final"
                        path="/step4"
                        active={state.currentStep === 4}
                      />  
                    </C.Sidebar>
                    <C.Page>
                        {children}
                    </C.Page>
                </C.Steps>
            </C.Area>
        </C.Container>
    )
}