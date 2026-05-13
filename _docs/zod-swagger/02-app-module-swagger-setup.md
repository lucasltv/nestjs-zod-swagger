# Etapa 02 — Wiring do AppModule + Setup do Swagger

**Data:** 13/05/2026
**Branch:** main
**Commit sugerido:** `feat: configure global ZodValidationPipe, ZodSerializerInterceptor and Swagger UI`

---

## Objetivo

Registrar `ZodValidationPipe` e `ZodSerializerInterceptor` globalmente e expor a documentação OpenAPI via Swagger UI em `/docs`.

## Arquivos modificados

### `src/app.module.ts`

- Adicionados imports: `APP_PIPE`, `APP_INTERCEPTOR` de `@nestjs/core`
- Adicionados imports: `ZodValidationPipe`, `ZodSerializerInterceptor` de `nestjs-zod`
- Registrado `ZodValidationPipe` como `APP_PIPE` global no array `providers`
- Registrado `ZodSerializerInterceptor` como `APP_INTERCEPTOR` global no array `providers`

### `src/main.ts`

- Adicionados imports: `SwaggerModule`, `DocumentBuilder` de `@nestjs/swagger`
- Adicionado import: `cleanupOpenApiDoc` de `nestjs-zod`
- Configurado `DocumentBuilder` com título `nestjs-zod POC` e versão `1.0`
- `SwaggerModule.createDocument` → `cleanupOpenApiDoc(document)` → `SwaggerModule.setup('docs', ...)`

## Critérios de aceite — status

- [x] `pnpm build` → exit 0, sem erros TypeScript
- [x] `pnpm start:dev` inicia sem erros
- [ ] `GET /docs` → Swagger UI carrega _(validação manual pendente)_
- [ ] `GET /docs-json` → JSON OpenAPI válido _(validação manual pendente)_
- [ ] `GET /` → `Hello World!` continua funcionando _(validação manual pendente)_

## Observações

- `cleanupOpenApiDoc` é chamado com o documento já criado, antes de passar para `SwaggerModule.setup` — obrigatório para schemas Zod v4 corretos.
- O `APP_PIPE` global com `ZodValidationPipe` só age sobre parâmetros tipados com `ZodDto`; o `GET /` atual retorna `string` e não é afetado.

## Débitos técnicos

- Nenhum exception filter configurado para `ZodValidationException` — as respostas de erro serão no formato padrão do `nestjs-zod`. Pode ser adicionado numa etapa futura se necessário.

## Pendências

- Validações manuais de runtime (iniciar servidor e checar `/docs`) ficam a cargo do desenvolvedor antes do merge.

---

## Próxima etapa recomendada

**Etapa 03 — Criação dos DTOs Zod do recurso `users`**

### Dependências desbloqueadas

- Infraestrutura base pronta; qualquer DTO criado com `createZodDto` já será validado pelo pipe e aparecerá no Swagger.

### Recomendação de modelo

- **Implementação:** Sonnet — criação de schemas Zod e DTOs é operacional.
- **Revisão:** Opus — decisões sobre quais features Zod demonstrar (enums, `.describe()`, schemas reutilizáveis com `.meta({ id })`) têm impacto no valor do experimento.
- **Risco arquitetural:** 🟢 Baixo — arquivos novos, sem impacto em código existente.
