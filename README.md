# 🎓 META 10 — Espaço Pedagógico

O **Meta 10** é um ecossistema educacional completo, desenvolvido para oferecer uma experiência de aprendizado dinâmica e integrada para alunos, controle pedagógico avançado para professores e gerenciamento total para a gestão pedagógica.

Construído sobre o framework **Next.js**, **TypeScript** e **Supabase**, o sistema adota padrões modernos de engenharia de software com uma arquitetura desacoplada e segura.

---

## 🚀 Tecnologias Utilizadas

O projeto utiliza um conjunto de tecnologias modernas focadas em performance, tipagem estática e segurança:

* **Core:** [Next.js 14](https://nextjs.org/) (App Router) & [React 18](https://react.dev/)
* **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
* **Estilização:** [Tailwind CSS](https://tailwindcss.com/) & [Lucide Icons](https://lucide.dev/)
* **Banco de Dados & Auth:** [Supabase](https://supabase.com/) (PostgreSQL com RLS - Row Level Security)
* **Validação de Dados:** [Zod](https://zod.dev/)

---

## 📂 Estrutura de Arquitetura (Camadas)

Para garantir escalabilidade e manutenibilidade, o backend interno e a lógica de dados do projeto foram refatorados para uma **Arquitetura em Camadas (Controller-Service-Repository)** sob a pasta `src`:

```mermaid
graph TD
    UI[Views / Next Pages] -->|Invoca| SA[Server Actions]
    SA -->|Delega para| C[Controllers]
    C -->|Valida e Processa| S[Services]
    S -->|Regra de Negócio| R[Repositories]
    R -->|Queries Isoladas| DB[(Supabase Database)]
```

* **`src/controllers`:** Gerenciam a entrada de dados do usuário, tratando requisições e formatando respostas para a interface.
* **`src/services`:** Centralizam toda a lógica e regras de negócio da aplicação (ex: validação de status de assinaturas, regras de liberação de conteúdo).
* **`src/repositories`:** Isolam a comunicação direta com o banco de dados Supabase, servindo como uma camada única de acesso a dados.
* **`src/models`:** Definem as interfaces de domínio e tipos estáticos do TypeScript.
* **`src/views`:** Contém os componentes e templates visuais puramente voltados para renderização e UI.

---

## 🔒 Perfis de Acesso & Controle de Segurança

O sistema possui regras rígidas de segurança com base na função (*role*) do usuário logado:

| Perfil | Acesso Permitido | Restrições |
| :--- | :--- | :--- |
| **Aluno** | `/aluno/*` (Resumos, Mapas Mentais, PDFs, Jogos, Simulados, Loja e Sugestões) | Bloqueado em qualquer rota `/admin/*` |
| **Professor** | `/admin/*` (Apenas abas pedagógicas: Questões, Simulados, PDFs, Jogos, Assuntos e Disciplinas) | Bloqueado nas abas financeiras e de gestão de usuários |
| **Admin** | Acesso completo a todas as áreas administrativas e pedagógicas do sistema | Sem restrições |

> 💡 **Nota de Segurança:** O controle é garantido no servidor através de *guards* centralizados (`src/lib/auth/guards.ts`) e políticas de segurança física nas tabelas do banco de dados (**Row Level Security - RLS** no Supabase).

---

## 🛠️ Como Executar o Projeto Localmente

### 1. Pré-requisitos
Certifique-se de ter o **Node.js** (versão 18 ou superior) instalado em sua máquina.

### 2. Configurar Variáveis de Ambiente
Copie o arquivo de exemplo e configure suas credenciais locais:
```bash
cp .env.local.example .env.local
```
Edite o arquivo `.env.local` e preencha as credenciais do seu projeto Supabase:
```env
NEXT_PUBLIC_SUPABASE_URL=seu-link-do-supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-publica
SUPABASE_SERVICE_ROLE_KEY=sua-chave-privada-service-role
```

### 3. Rodar as Migrações do Banco de Dados
Acesse o seu dashboard do Supabase, abra o **SQL Editor** e execute os scripts de migração ordenados de `0001` a `0009` localizados na pasta:
`supabase/migrations/`

### 4. Instalar as Dependências
```bash
npm install
```

### 5. Iniciar o Servidor de Desenvolvimento
```bash
npm run dev
```
O projeto estará disponível em `http://localhost:3000`.

---

## 📦 Comandos Disponíveis

* `npm run dev` - Inicia o servidor de desenvolvimento local.
* `npm run build` - Gera a build otimizada de produção da aplicação.
* `npm run start` - Executa o servidor de produção após o build.
* `npm run lint` - Analisa o código em busca de erros de sintaxe ou boas práticas.
