# Etapa 04 — Controller, Service e Module do recurso `users`

**Data:** 13/05/2026
**Branch:** main
**Commit sugerido:** `feat(users): add UsersController, UsersService and UsersModule`

---

## Objetivo

Criar o módulo `users` completo e registrá-lo no `AppModule`, tornando o experimento plenamente funcional e validável via Swagger UI.

## Arquivos criados

### `src/users/users.service.ts`

- Mock em memória com array `users: UserResponseDto[]`
- `create(dto)` — gera UUID com `crypto.randomUUID()`, persiste e retorna
- `findAll(query)` — filtra por `role` + paginação via `page`/`limit`
- `findOne(id)` — busca por UUID, lança `NotFoundException` se não encontrado

### `src/users/users.controller.ts`

- `@ApiTags('users')` — agrupa endpoints na seção "users" do Swagger
- `POST /users` — `@Body() CreateUserDto` + `@ZodResponse({ status: 201, type: UserResponseDto })`
- `GET /users` — `@Query() ListUsersQueryDto` + `@ZodResponse({ type: [UserResponseDto] })`
- `GET /users/:id` — `@Param('id')` + `@ZodResponse({ type: UserResponseDto })`

### `src/users/users.module.ts`

- Module padrão com `UsersController` e `UsersService`

## Arquivos modificados

### `src/app.module.ts`

- Import de `UsersModule` adicionado
- `UsersModule` adicionado em `imports: [UsersModule]`

## Critérios de aceite — status

- [x] `pnpm build` → BUILD_OK, sem erros TypeScript
- [ ] `GET /docs` → seção `users` com 3 endpoints _(validação manual)_
- [ ] `POST /users` válido → 201 + objeto com `id` UUID _(validação manual)_
- [ ] `POST /users` inválido → 400 com array de erros Zod _(validação manual)_
- [ ] `GET /users?role=admin` → array filtrado _(validação manual)_
- [ ] `GET /users/:id` inexistente → 404 _(validação manual)_
- [ ] `Address` aparece em `components/schemas` como `$ref` _(validação manual)_

## Validações manuais

```bash
pnpm start:dev

# POST válido
curl -s -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Lucas","email":"lucas@test.com","role":"admin","age":30}' | jq .

# POST inválido (name muito curto + email inválido + age < 18)
curl -s -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"X","email":"not-an-email","age":10}' | jq .

# GET com filtro e paginação
curl -s "http://localhost:3000/users?role=admin&page=1&limit=5" | jq .

# GET por ID inexistente
curl -s http://localhost:3000/users/00000000-0000-0000-0000-000000000000 | jq .

# Swagger UI
open http://localhost:3000/docs
```

## Débitos técnicos

- Nenhum introduzido.
- O service usa array em memória — reiniciar o servidor limpa os dados (comportamento esperado para um POC).

---

## Status do experimento

**Todas as 4 etapas concluídas.** O experimento está completo e pronto para validação manual.

### Resumo das features demonstradas

| Feature nestjs-zod                    | Onde aparece                                  |
| ------------------------------------- | --------------------------------------------- |
| `createZodDto`                        | Todos os DTOs                                 |
| `ZodValidationPipe` (global)          | Valida `@Body()` e `@Query()` automaticamente |
| `ZodSerializerInterceptor` (global)   | Serializa responses via `@ZodResponse`        |
| `@ZodResponse`                        | `POST /users`, `GET /users`, `GET /users/:id` |
| `cleanupOpenApiDoc`                   | `main.ts` — corrige schemas no OpenAPI doc    |
| `@ApiTags`                            | Agrupa endpoints no Swagger UI                |
| `z.enum` → OpenAPI `enum`             | Campo `role`                                  |
| `.default()` → OpenAPI `default`      | `role`, `page`, `limit`                       |
| `.describe()` → OpenAPI `description` | Todos os campos                               |
| `.meta({ id })` → OpenAPI `$ref`      | `AddressSchema`                               |
| `z.coerce.number()`                   | Query params `page` e `limit`                 |
