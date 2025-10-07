# Projeto de Microserviços com NestJS: Library e Mail Service (Windows)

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
| **Docker Desktop** | Para executar RabbitMQ no Windows. |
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

## Como Executar o Projeto no Windows

### Pré-requisitos

1. **Node.js** (v18 ou superior)
   - Baixe e instale do site oficial: https://nodejs.org/
   - Verifique a instalação: `node --version` e `npm --version`

2. **Git para Windows**
   - Baixe e instale do site oficial: https://git-scm.com/download/win
   - Inclui o Git Bash que será útil para alguns comandos

3. **Docker Desktop para Windows**
   - Baixe e instale do site oficial: https://www.docker.com/products/docker-desktop/
   - Necessário para executar o RabbitMQ

4. **Visual Studio Code** (recomendado)
   - Editor de código com excelente suporte para TypeScript e NestJS
   - Baixe do site oficial: https://code.visualstudio.com/

5. **(Opcional) GitHub CLI**
   - Para facilitar a criação de repositórios
   - Baixe do site oficial: https://cli.github.com/

### Passos para Execução

#### 1. Preparar o Ambiente

**Opção A: Usando PowerShell (Recomendado)**
```powershell
# Abra o PowerShell como Administrador
# Verifique se o Node.js está instalado
node --version
npm --version

# Verifique se o Docker está rodando
docker --version
```

**Opção B: Usando Git Bash**
```bash
# Abra o Git Bash
# Os comandos serão similares aos do Linux
node --version
npm --version
docker --version
```

#### 2. Extrair e Configurar o Projeto

```powershell
# Extraia o arquivo ZIP do projeto para uma pasta, por exemplo:
# C:\projetos\microservices-project

# Navegue até a pasta do projeto
cd C:\projetos\microservices-project

# Verifique se os diretórios foram extraídos corretamente
dir
# Deve mostrar: library-service, mail-service, docker-compose.yml, README.md
```

#### 3. Configurar o RabbitMQ com Docker

```powershell
# Certifique-se de que o Docker Desktop está rodando
# Inicie o RabbitMQ usando Docker Compose
docker-compose up -d

# Verifique se o container está rodando
docker ps

# Acesse a interface de gerenciamento do RabbitMQ
# Abra o navegador em: http://localhost:15672
# Usuário: admin, Senha: admin123
```

**Alternativa sem Docker (Instalação Nativa):**
Se preferir não usar Docker, você pode instalar o RabbitMQ diretamente no Windows:
1. Baixe o Erlang: https://www.erlang.org/downloads
2. Baixe o RabbitMQ: https://www.rabbitmq.com/download.html
3. Instale ambos seguindo as instruções
4. Ative o plugin de management: `rabbitmq-plugins enable rabbitmq_management`

#### 4. Configurar Variáveis de Ambiente

**Para o Library Service:**
```powershell
cd library-service

# Copie o arquivo .env de exemplo (se existir) ou crie um novo
# No Windows, você pode usar o Notepad
notepad .env
```

Conteúdo do arquivo `.env` para library-service:
```env
PORT=3000
DATABASE_PATH=library.db
RABBITMQ_URL=amqp://admin:admin123@localhost:5672
```

**Para o Mail Service:**
```powershell
cd ..\mail-service

# Crie ou edite o arquivo .env
notepad .env
```

Conteúdo do arquivo `.env` para mail-service:
```env
PORT=3001
RABBITMQ_URL=amqp://admin:admin123@localhost:5672

# Configurações SMTP (Brevo/SendinBlue) - Opcional para testes
SMTP_HOST=smtp-relay.brevo.com
SMTP_PORT=587
SMTP_USER=seu_email@example.com
SMTP_PASS=sua_api_key_brevo

# Email de origem
FROM_EMAIL=noreply@library.com
```

#### 5. Instalar Dependências e Iniciar os Serviços

**Abra dois terminais PowerShell ou Git Bash separados:**

**Terminal 1: Library Service**
```powershell
cd C:\projetos\microservices-project\library-service

# Instalar dependências
npm install

# Iniciar o serviço em modo de desenvolvimento
npm run start:dev
```

**Terminal 2: Mail Service**
```powershell
cd C:\projetos\microservices-project\mail-service

# Instalar dependências
npm install

# Iniciar o serviço em modo de desenvolvimento
npm run start:dev
```

#### 6. Testar os Fluxos

**Usando PowerShell com Invoke-RestMethod:**

```powershell
# Criar um usuário
$userBody = @{
    email = "teste@example.com"
    name = "Usuário Teste"
    phone = "(11) 99999-9999"
} | ConvertTo-Json

$user = Invoke-RestMethod -Uri "http://localhost:3000/users" -Method Post -Body $userBody -ContentType "application/json"
Write-Host "Usuário criado: $($user.id)"

# Criar um livro
$bookBody = @{
    title = "O Senhor dos Anéis"
    author = "J.R.R. Tolkien"
    isbn = "978-85-359-0277-5"
} | ConvertTo-Json

$book = Invoke-RestMethod -Uri "http://localhost:3000/books" -Method Post -Body $bookBody -ContentType "application/json"
Write-Host "Livro criado: $($book.id)"

# Alugar o livro
$rentBody = @{
    bookId = $book.id
    userId = $user.id
} | ConvertTo-Json

$rental = Invoke-RestMethod -Uri "http://localhost:3000/books/rent" -Method Post -Body $rentBody -ContentType "application/json"
Write-Host "Livro alugado com sucesso!"
```

**Usando curl (se instalado ou via Git Bash):**

```bash
# Criar um usuário
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d "{\"email\": \"teste@example.com\", \"name\": \"Usuário Teste\", \"phone\": \"(11) 99999-9999\"}"

# Criar um livro
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d "{\"title\": \"O Senhor dos Anéis\", \"author\": \"J.R.R. Tolkien\", \"isbn\": \"978-85-359-0277-5\"}"

# Alugar o livro (substitua os IDs pelos retornados nos comandos anteriores)
curl -X POST http://localhost:3000/books/rent \
  -H "Content-Type: application/json" \
  -d "{\"bookId\": \"ID_DO_LIVRO\", \"userId\": \"ID_DO_USUARIO\"}"
```

#### 7. Verificar os Logs

Nos terminais onde os serviços estão rodando, você deve ver:

**Library Service:**
- Logs de conexão com o banco SQLite
- Logs de conexão com RabbitMQ
- Logs de publicação de eventos

**Mail Service:**
- Logs de conexão com RabbitMQ
- Logs de processamento de eventos
- Logs de envio de e-mails (simulados)

#### 8. Monitorar o RabbitMQ

Acesse http://localhost:15672 no navegador para ver:
- Filas criadas automaticamente
- Mensagens sendo processadas
- Estatísticas de consumo

## Solução de Problemas Comuns no Windows

### 1. Erro de Permissão no PowerShell
```powershell
# Se houver erro de execução de scripts, execute:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### 2. Porta já em uso
```powershell
# Verificar quais portas estão em uso
netstat -ano | findstr :3000
netstat -ano | findstr :3001
netstat -ano | findstr :5672

# Matar processo se necessário (substitua PID pelo número do processo)
taskkill /PID <PID> /F
```

### 3. Docker não está rodando
- Certifique-se de que o Docker Desktop está iniciado
- Verifique se a virtualização está habilitada no BIOS
- Reinicie o Docker Desktop se necessário

### 4. Problemas com node_modules
```powershell
# Limpar cache do npm
npm cache clean --force

# Deletar node_modules e reinstalar
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

## Estrutura de Arquivos

```
microservices-project/
├── docker-compose.yml
├── README.md
├── library-service/
│   ├── src/
│   │   ├── domain/
│   │   │   ├── entities/
│   │   │   └── repositories/
│   │   ├── application/
│   │   │   ├── use-cases/
│   │   │   └── dtos/
│   │   ├── infrastructure/
│   │   │   ├── database/
│   │   │   └── messaging/
│   │   └── presentation/
│   │       ├── controllers/
│   │       └── modules/
│   ├── package.json
│   └── .env
└── mail-service/
    ├── src/
    │   ├── services/
    │   ├── templates/
    │   ├── interfaces/
    │   └── consumers/
    ├── package.json
    └── .env
```

## Próximos Passos

1. **Configurar SMTP Real**: Para envio real de e-mails, configure uma conta no Brevo ou outro provedor SMTP.
2. **Banco de Dados**: Para produção, considere migrar do SQLite para PostgreSQL ou MySQL.
3. **Testes**: Implemente testes unitários e de integração.
4. **Deploy**: Configure CI/CD para deploy automatizado.
5. **Monitoramento**: Adicione logs estruturados e métricas.

## Conclusão

Este projeto serve como um guia prático e completo para a implementação de microserviços com NestJS no ambiente Windows, abordando desde a estruturação do código com arquitetura limpa até a comunicação assíncrona e integração com serviços externos. Os testes realizados confirmam que os fluxos de criação de usuário e aluguel de livro estão funcionando corretamente, com os eventos sendo publicados pelo `Library Service` e consumidos pelo `Mail Service` para o envio dos respectivos e-mails.
