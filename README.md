# Sistema de Autenticação com Next.js, JWT e Prisma

Este projeto é uma implementação de um sistema completo de autenticação utilizando Next.js, Prisma, JWT e React Hook Form com validação via Zod. Ele permite registro de usuários, login, manutenção de sessão via cookies.

O **Next.js** é a base do projeto, fornecendo tanto o frontend quanto a infraestrutura de rotas de API do backend, permitindo que o projeto seja organizado de forma modular, com APIs serverless diretamente integradas ao frontend. Ele também possibilita o uso de Middlewares para controlar o acesso a páginas protegidas, verificando o token JWT nos cookies.

O **Prisma** é utilizado como ORM (Object-Relational Mapping) para interagir com o banco de dados. Ele simplifica operações de criação, leitura, atualização e exclusão de usuários, além de garantir tipagem segura com TypeScript. O Prisma é responsável por armazenar informações de usuários, incluindo emails e senhas hashadas.

O **JWT (JSON Web Token)** é usado para autenticação baseada em token. Ao fazer login ou cadastrar um usuário, o servidor gera um token contendo informações do usuário, que é armazenado em cookies httpOnly. Este token é verificado em Middlewares para restringir acesso a rotas privadas e manter a sessão do usuário.

O **bcrypt** é utilizado para hash de senhas, garantindo que as senhas nunca sejam armazenadas em texto puro no banco de dados. Isso oferece uma camada de segurança essencial no gerenciamento de credenciais.

O **React Hook Form** junto com o **Zod** oferece validação de formulários de forma eficiente e com tipagem completa. Zod permite definir esquemas de validação, como mínimo de caracteres em senha, validação de email e checagem de senha e confirmação, enquanto React Hook Form integra essas validações ao frontend, gerando feedback instantâneo ao usuário.

## Estrutura de arquivos

* `app/api/auth/`: Contém todas as rotas de autenticação, incluindo cadastro (`register`), login (`login`) e qualquer outro endpoint relacionado a autenticação. Cada rota é organizada como `route.ts` para operações HTTP (GET, POST, etc.).

* `app/lib/`: Contém funções utilitárias e helpers. Por exemplo, `auth.ts` é responsável por gerar e verificar JWTs, abstraindo a lógica de autenticação.

* `app/dashboard/`: Contém páginas privadas que exigem autenticação. O acesso é protegido por um Middleware, que verifica a presença e validade do JWT no cookie antes de permitir a renderização.

* `app/(components)/`: Armazena componentes React reutilizáveis, como inputs de formulário, botões e ícones, permitindo um desenvolvimento mais limpo e modular.

* `middleware.ts`: Middleware central que intercepta todas as requisições, redirecionando usuários não autenticados de páginas privadas para o login e usuários autenticados de páginas públicas para o dashboard. Ele garante que o fluxo de autenticação baseado em JWT seja consistente em toda a aplicação.

## Funcionalidades principais

O sistema permite que um usuário se cadastre, faça login e tenha sua sessão mantida via cookies. Rotas privadas são protegidas por Middlewares que verificam o token JWT, e formulários possuem validação robusta com feedback instantâneo.

Este projeto demonstra como integrar autenticação JWT com Next.js e Prisma de maneira segura, modular e escalável. Ele serve como base sólida para qualquer aplicação que precise de login, cadastro, sessão baseada em token e gerenciamento de senha.

## Como rodar

```
npm install
npm run dev
```

## Tecnologias utilizadas

* Next.js
* Prisma
* JWT (jsonwebtoken)
* bcrypt
* React Hook Form
* Zod
* Tailwind CSS
* Lucide React