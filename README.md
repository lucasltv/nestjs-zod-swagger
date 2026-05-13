# nestjs-zod-swagger

POC de integração entre [`nestjs-zod`](https://github.com/BenLorantfy/nestjs-zod) e `@nestjs/swagger`, explorando como schemas Zod se traduzem automaticamente em documentação OpenAPI.

## Objetivo

Validar o uso de `nestjs-zod` v5 (Zod v4) como substituto do `class-validator` / `class-transformer`, aproveitando a geração automática de documentação Swagger a partir dos próprios schemas de validação.

## Stack

- **NestJS** 11
- **nestjs-zod** 5 + **Zod** 4
- **@nestjs/swagger** 11 + **swagger-ui-express** 5
- **pnpm** + **TypeScript**

## Features demonstradas

| Feature                             | Descrição                                                         |
| ----------------------------------- | ----------------------------------------------------------------- |
| `createZodDto`                      | Cria DTOs NestJS a partir de schemas Zod                          |
| `ZodValidationPipe` (global)        | Valida `@Body()` e `@Query()` automaticamente                     |
| `ZodSerializerInterceptor` (global) | Serializa responses, prevenindo vazamento de dados                |
| `@ZodResponse`                      | Combina serialização + documentação OpenAPI em um único decorator |
| `cleanupOpenApiDoc`                 | Pós-processa o documento OpenAPI para compatibilidade com Zod v4  |
| `z.enum`                            | Mapeado como `enum` no OpenAPI                                    |
| `.default()`                        | Mapeado como `default` no OpenAPI                                 |
| `.describe()`                       | Mapeado como `description` em cada campo                          |
| `.meta({ id })`                     | Gera schemas reutilizáveis com `$ref` no OpenAPI                  |
| `z.coerce.number()`                 | Converte query params `string → number` automaticamente           |

## Estrutura relevante

```
src/
├── main.ts                  # Bootstrap + Swagger setup com cleanupOpenApiDoc
├── app.module.ts            # Pipe e interceptor globais
└── users/
    ├── users.dto.ts         # Schemas Zod + DTOs (CreateUserDto, UserResponseDto, ListUsersQueryDto)
    ├── users.service.ts     # Mock em memória
    ├── users.controller.ts  # POST /users, GET /users, GET /users/:id
    └── users.module.ts
```

## Como rodar

```bash
pnpm install
pnpm start:dev
```

Swagger UI disponível em: `http://localhost:3000/docs`

## Endpoints

| Método | Rota         | Descrição                                              |
| ------ | ------------ | ------------------------------------------------------ |
| `POST` | `/users`     | Cria usuário (valida body com Zod)                     |
| `GET`  | `/users`     | Lista usuários (query params: `page`, `limit`, `role`) |
| `GET`  | `/users/:id` | Busca usuário por UUID (404 se não encontrado)         |

## Exemplos

```bash
# Criar usuário válido
curl -s -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Lucas","email":"lucas@test.com","role":"admin","age":30}' | jq .

# Body inválido → 400 com erros Zod detalhados
curl -s -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"X","email":"not-an-email","age":10}' | jq .

# Listar com filtro e paginação
curl -s "http://localhost:3000/users?role=admin&page=1&limit=5" | jq .

# Buscar por ID inexistente → 404
curl -s http://localhost:3000/users/00000000-0000-0000-0000-000000000000 | jq .
```

## Notas sobre Swagger em produção

Por padrão o Swagger fica ativo em todos os ambientes neste POC. Em projetos reais, o padrão recomendado é condicionar por env var e proteger com Basic Auth:

```ts
if (process.env.SWAGGER_ENABLED === 'true') {
  if (process.env.NODE_ENV === 'production') {
    app.use(
      '/docs',
      basicAuth({
        users: { [process.env.SWAGGER_USER]: process.env.SWAGGER_PASS },
        challenge: true,
      }),
    );
  }
  SwaggerModule.setup('docs', app, cleanupOpenApiDoc(document));
}
```

## Referências

- [nestjs-zod — documentação oficial](https://github.com/BenLorantfy/nestjs-zod)
- [Zod v4](https://zod.dev)
- [NestJS OpenAPI](https://docs.nestjs.com/openapi/introduction)
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).
