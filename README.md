# CRUD de Usuários

Aplicação web desenvolvida como atividade prática para consolidação de conhecimentos em Front-end, Back-end e Banco de Dados.

O sistema permite realizar o cadastro, consulta, atualização e exclusão de usuários.

## Tecnologias utilizadas

### Back-end
- Java 21
- Spring Boot
- Spring Data JPA
- Maven
- REST API

### Banco de Dados
- MySQL 8.0

### Front-end
- HTML5
- CSS3
- JavaScript

### Controle de versão
- Git
- GitHub

## Funcionalidades

- Cadastro de usuários
- Listagem de usuários
- Consulta de usuário por ID
- Atualização de usuários
- Exclusão de usuários
- Confirmação antes da exclusão
- Validação dos campos obrigatórios
- Validação de formato de e-mail
- Persistência dos dados no MySQL

## Dados do usuário

O sistema trabalha com os seguintes campos:

- ID
- Nome
- E-mail
- CPF
- Telefone
- Data de nascimento
- Data de cadastro

## Estrutura do projeto

crud-usuarios/
├── database.sql
├── pom.xml
├── README.md
└── src/
    └── main/
        ├── java/
        │   └── com/
        │       └── crud/
        │           └── usuarios/
        │               ├── controller/
        │               │   └── UsuarioController.java
        │               ├── model/
        │               │   └── Usuario.java
        │               ├── repository/
        │               │   └── UsuarioRepository.java
        │               ├── service/
        │               │   └── UsuarioService.java
        │               └── CrudUsuariosApplication.java
        │
        └── resources/
            ├── static/
            │   ├── index.html
            │   ├── style.css
            │   └── script.js
            └── application.properties

Banco de Dados

O banco utilizado pela aplicação é:

crud_usuarios

O script para criação do banco e da tabela está disponível no arquivo:

database.sql
Como executar
1. Requisitos

É necessário ter instalado:

Java 21
Maven
MySQL 8.0
2. Criar o banco

Execute o arquivo database.sql no MySQL Workbench ou pelo terminal MySQL.

3. Configurar o acesso ao banco

No arquivo:

src/main/resources/application.properties

configure o usuário e a senha do MySQL.

Exemplo:

spring.datasource.username=root
spring.datasource.password=SUA_SENHA
4. Executar a aplicação

No terminal, dentro da pasta do projeto:

mvn spring-boot:run

Ou execute a classe:

CrudUsuariosApplication.java

pela IDE.

5. Acessar o sistema

Depois que o Spring Boot iniciar, acesse:

http://localhost:8080
Endpoints da API
Método	Endpoint	Descrição
POST	/usuarios	Cadastrar usuário
GET	/usuarios	Listar usuários
GET	/usuarios/{id}	Consultar usuário por ID
PUT	/usuarios/{id}	Atualizar usuário
DELETE	/usuarios/{id}	Excluir usuário
Arquitetura

A aplicação utiliza uma arquitetura em camadas:

Front-end
    ↓
Controller
    ↓
Service
    ↓
Repository
    ↓
MySQL

Essa organização permite separar as responsabilidades de cada parte da aplicação, facilitando manutenção e evolução do sistema.
