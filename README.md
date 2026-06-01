# MultiForm React (TypeScript)

Este projeto é um **formulário multi-etapas (multiform)** desenvolvido em **React com TypeScript**.  
Ele coleta informações básicas de um desenvolvedor e exibe os resultados ao final, tanto na **página final** quanto no **console log**.

##  Tecnologias utilizadas
- **React** — biblioteca principal para construção da interface
- **TypeScript** — tipagem estática para maior segurança e clareza
- **React Hooks** — `useContext`, `useReducer`, `Provider`
- **JavaScript (ES6+)**
- **HTML/CSS simples** — sem uso de CSS Modules, Styled Components ou Vite


## 🧠 Lógica de funcionamento
- O estado global do formulário é controlado com `useReducer` e compartilhado via `Context` + `Provider`.
- Cada etapa acessa e atualiza os dados através do contexto.
- A tipagem em **TypeScript** garante que os campos e ações do reducer sejam bem definidos.
- A navegação entre etapas é feita com botões **Próximo** e **Voltar**.
- Ao final, os dados preenchidos são:
  - Exibidos em uma **página de resumo**.
  - Impressos no **console log** para conferência.

## 📦 Instalação e execução
```bash
git clone https://github.com/H-Codd/MultiForm.git
cd MultiForm
npm install
npm start
