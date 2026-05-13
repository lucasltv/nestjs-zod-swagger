# Etapa 03 — Criação dos DTOs Zod do recurso `users`

**Data:** 13/05/2026
**Branch:** main
**Commit sugerido:** `feat(users): add Zod DTOs for request validation and response serialization`

---

## Objetivo

Criar os contratos do recurso `users` via `createZodDto`, demonstrando as principais features do Zod que se traduzem em documentação OpenAPI.

## Arquivos criados

### `src/users/users.dto.ts`

| Artefato            | Tipo                                     | Finalidade                                   |
| ------------------- | ---------------------------------------- | -------------------------------------------- |
| `AddressSchema`     | schema Zod c/ `.meta({ id: 'Address' })` | Schema reutilizável → gera `$ref` no OpenAPI |
| `UserRoleSchema`    | `z.enum(['admin', 'user'])`              | Enum → campo `enum` no OpenAPI               |
| `CreateUserDto`     | `createZodDto(CreateUserSchema)`         | Body de `POST /users`                        |
| `UserResponseDto`   | `createZodDto(UserResponseSchema)`       | Response de `POST` e `GET /users`            |
| `ListUsersQueryDto` | `createZodDto(ListUsersQuerySchema)`     | Query params de `GET /users`                 |

## Features Zod demonstradas

| Feature                    | Campo/Schema              | Efeito no OpenAPI                                             |
| -------------------------- | ------------------------- | ------------------------------------------------------------- |
| `z.string().min(2)`        | `name`                    | `minLength: 2`                                                |
| `z.string().email()`       | `email`                   | `format: email`                                               |
| `z.number().int().min(18)` | `age`                     | `minimum: 18`, `type: integer`                                |
| `z.enum([...])`            | `role`                    | `enum: ['admin', 'user']`                                     |
| `.default('user')`         | `role`                    | `default: 'user'`                                             |
| `.optional()`              | `age`, `address`, `state` | campo não listado em `required`                               |
| `.describe(...)`           | todos os campos           | `description` no schema OpenAPI                               |
| `.meta({ id: 'Address' })` | `AddressSchema`           | `$ref: '#/components/schemas/Address'`                        |
| `z.coerce.number()`        | `page`, `limit`           | conversão automática `string → number` para query params HTTP |
| `z.string().uuid()`        | `id`                      | `format: uuid`                                                |
| `z.string().length(2)`     | `state`                   | `minLength: 2, maxLength: 2`                                  |

## Critérios de aceite — status

- [x] `pnpm build` → exit 0, sem erros TypeScript
- [x] 3 DTOs exportados corretamente
- [x] `AddressSchema` com `.meta({ id: 'Address' })` para `$ref`
- [ ] Validação do schema OpenAPI via Swagger UI _(desbloqueada na Etapa 04)_

## Observações

- `z.coerce.number()` em `ListUsersQueryDto` é necessário porque query params chegam como `string` no HTTP — sem coerce a validação quebraria com `"1"` em vez de `1`.
- `UserResponseSchema` recria os campos manualmente (não reutiliza `CreateUserSchema`) para manter flexibilidade de divergência futura entre input e output.

## Débitos técnicos

- Nenhum introduzido.

---

## Próxima etapa recomendada

**Etapa 04 — Controller, Service e Module do recurso `users`**

### Dependências desbloqueadas

- Os 3 DTOs estão prontos para uso nos decorators `@Body()`, `@Query()` e `@ZodResponse()`.

### Recomendação de modelo

- **Implementação:** Sonnet — wiring de controller/service/module é operacional.
- **Revisão:** Sonnet — verificar que os schemas aparecem corretamente no Swagger UI.
- **Risco arquitetural:** 🟢 Baixo — arquivos novos, módulo isolado registrado no `AppModule`.
