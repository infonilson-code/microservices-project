'''
# Projeto de Microserviços com NestJS: Library e Mail Service

Este projeto demonstra a criação de uma arquitetura de microserviços utilizando NestJS, TypeORM, RabbitMQ e outras tecnologias modernas. A aplicação é composta por dois serviços principais:

- **Library Service**: Responsável pela lógica de negócio principal, incluindo o gerenciamento de usuários e livros.
- **Mail Service**: Responsável pelo envio de e-mails transacionais, como boas-vindas a novos usuários e confirmação de aluguel de livros.

## Arquitetura

A arquitetura segue os princípios de **Arquitetura Limpa (Clean Architecture)**, separando as responsabilidades em camadas distintas para garantir um código mais organizado, testável e de fácil manutenção.

- **Domain**: Contém as entidades de negócio e as interfaces dos repositórios.
- **Application**: Orquestra os fluxos de negócio (casos de uso) e define os DTOs (Data Transfer Objects).
- **Infrastructure**: Implementa as interfaces definidas no domínio, como repositórios de banco de dados e serviços de mensageria.
- **Presentation**: Expõe a aplicação para o mundo externo através de controllers (API REST).

### Diagrama da Arquitetura

```mermaid
graph TD
    A[Usuário] --> B{API Gateway / Load Balancer}
    B --> C[Library Service (NestJS)]
    C --> D[Banco de Dados (SQLite)]
    C --> E{RabbitMQ}
    E --> F[Mail Service (NestJS)]
    F --> G[Serviço de Email (Brevo/SMTP)]

    subgraph "Library Service"
        C
        D
    end

    subgraph "Mail Service"
        F
        G
    end
```

## Tecnologias Utilizadas

| Ferramenta/Tecnologia | Propósito |
| :--- | :--- |
| **NestJS** | Framework principal para construção dos serviços. |
| **TypeScript** | Linguagem de programação. |
| **TypeORM** | ORM para interação com o banco de dados. |
| **SQLite** | Banco de dados relacional leve para desenvolvimento. |
| **RabbitMQ** | Broker de mensageria para comunicação assíncrona. |
| **Nodemailer** | Biblioteca para envio de e-mails. |
| **Pug** | Template engine para os e-mails HTML. |
| **Docker** | Utilizado para containerizar o RabbitMQ (opcional). |
| **GitHub** | Controle de versão e repositório do código. |

## Estrutura dos Projetos

### 1. Library Service

Localizado no diretório `library-service`, este é o serviço principal.

- **Módulo de Usuários (`UsersModule`)**:
  - `POST /users`: Cadastro de novos usuários.
  - `GET /users`: Listagem de todos os usuários.
  - `GET /users/:id`: Consulta de um usuário específico.

- **Módulo de Livros (`BooksModule`)**:
  - `POST /books`: Cadastro de novos livros.
  - `GET /books`: Listagem de todos os livros.
  - `POST /books/rent`: Rota para alugar um livro, que verifica a disponibilidade.

### 2. Mail Service

Localizado no diretório `mail-service`, este serviço é responsável exclusivamente pelo envio de e-mails.

- **Consumidores de Eventos**:
  - **`user.created`**: Ao receber este evento, dispara um e-mail de boas-vindas para o novo usuário.
  - **`book.rented`**: Ao receber este evento, dispara um e-mail de confirmação do aluguel para o usuário.

## Como Executar o Projeto

### Pré-requisitos

- Node.js (v18+)
- npm ou Yarn
- RabbitMQ (pode ser via Docker ou instalado localmente)
- (Opcional) Conta no [Brevo (antigo Sendinblue)](https://www.brevo.com) para envio real de e-mails.

### Passos para Execução

1. **Clonar os Repositórios**:
   ```bash
   # É necessário autenticar-se no GitHub via CLI
   gh repo create library-service --public --clone
   gh repo create mail-service --public --clone
   ```

2. **Configurar o RabbitMQ**:
   - Se estiver usando Docker, crie um arquivo `docker-compose.yml` na raiz do projeto e execute `docker-compose up -d`.
   - Se instalado localmente, inicie o serviço e crie um usuário com as permissões necessárias.

3. **Configurar Variáveis de Ambiente**:
   - Em cada projeto (`library-service` e `mail-service`), renomeie o arquivo `.env.example` para `.env`.
   - Preencha as variáveis, especialmente `RABBITMQ_URL` e as credenciais SMTP no `mail-service`.

4. **Instalar Dependências e Iniciar os Serviços**:

   Abra dois terminais separados, um para cada serviço.

   **Terminal 1: Library Service**
   ```bash
   cd library-service
   npm install
   npm run start:dev
   ```

   **Terminal 2: Mail Service**
   ```bash
   cd mail-service
   npm install
   npm run start:dev
   ```

5. **Testar os Fluxos**:
   - **Criar um usuário**:
     ```bash
     curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d '{"email": "teste@example.com", "name": "Usuário Teste"}'
     ```
     *Verifique o log do Mail Service para confirmar o envio do e-mail de boas-vindas.*

   - **Criar e alugar um livro**:
     ```bash
     # Crie o livro
     curl -X POST http://localhost:3000/books -H "Content-Type: application/json" -d '{"title": "O Senhor dos Anéis", "author": "J.R.R. Tolkien"}'

     # Alugue o livro (substitua os IDs conforme o retorno dos comandos anteriores)
     curl -X POST http://localhost:3000/books/rent -H "Content-Type: application/json" -d '{"bookId": "ID_DO_LIVRO", "userId": "ID_DO_USUARIO"}'
     ```
     *Verifique o log do Mail Service para confirmar o envio do e-mail de confirmação de aluguel.*

## Conclusão

Este projeto serve como um guia prático e completo para a implementação de microserviços com NestJS, abordando desde a estruturação do código com arquitetura limpa até a comunicação assíncrona e integração com serviços externos. Os testes realizados confirmam que os fluxos de criação de usuário e aluguel de livro estão funcionando corretamente, com os eventos sendo publicados pelo `Library Service` e consumidos pelo `Mail Service` para o envio dos respectivos e-mails.
'''
