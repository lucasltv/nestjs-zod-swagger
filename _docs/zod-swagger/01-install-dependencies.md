# Etapa 01 — Instalação de Dependências

**Data:** 13/05/2026
**Branch:** main
**Commit sugerido:** `chore: install nestjs-zod, zod v4, and swagger dependencies`

---

## Objetivo

Instalar todos os pacotes necessários para o experimento `nestjs-zod` + Swagger, sem alterar nenhum arquivo de código-fonte.

## Pacotes instalados

### `dependencies`

| Pacote               | Versão |
| -------------------- | ------ |
| `nestjs-zod`         | 5.3.0  |
| `zod`                | 4.4.3  |
| `@nestjs/swagger`    | 11.4.2 |
| `swagger-ui-express` | 5.0.1  |

### `devDependencies`

| Pacote                      | Versão |
| --------------------------- | ------ |
| `@types/swagger-ui-express` | 4.1.8  |

## Arquivos modificados

- `package.json`
- `pnpm-lock.yaml`

## Critérios de aceite — status

- [x] `pnpm install` sem erros de peer deps
- [x] `pnpm build` continua passando (exit code 0)
- [x] Todos os pacotes presentes em `package.json` com versões corretas

## Observações

- Warnings de subdependências depreciadas (`glob@10.5.0`, `glob@7.2.3`, `inflight@1.0.6`) são transitivos e não impactam o projeto.
- `pnpm` exibiu aviso sobre build scripts ignorados (`@nestjs/core`, `@scarf/scarf`, `unrs-resolver`) — comportamento padrão e esperado do pnpm v10.

## Débitos técnicos

Nenhum introduzido nesta etapa.

## Pendências

Nenhuma.

---

## Próxima etapa recomendada

**Etapa 02 — Wiring do AppModule + setup do Swagger no main.ts**

### Dependências desbloqueadas

Os imports de `nestjs-zod` e `@nestjs/swagger` agora estão disponíveis. A Etapa 02 pode ser iniciada imediatamente.

### Recomendação de modelo

- **Implementação:** Sonnet — wiring de pipes/interceptors globais e configuração do Swagger é operacional e direto.
- **Revisão:** Sonnet — verificar que pipes e interceptors estão corretamente registrados e que a rota `/docs` carrega.
- **Risco arquitetural:** 🟡 Médio — a ordem de registro do pipe/interceptor e o `cleanupOpenApiDoc` têm impacto global na aplicação.
