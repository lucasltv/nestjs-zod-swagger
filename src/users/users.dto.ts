import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

// T3.2 — Reusable schema with $ref in OpenAPI
const AddressSchema = z
  .object({
    street: z.string().min(1).describe('Street name and number'),
    city: z.string().min(1).describe('City name'),
    state: z.string().length(2).optional().describe('State code (2 letters)'),
  })
  .meta({ id: 'Address' });

// T3.1 — Role enum
const UserRoleSchema = z.enum(['admin', 'user']);

// T3.3 — Request body schema for POST /users
const CreateUserSchema = z.object({
  name: z.string().min(2).describe('Full name (minimum 2 characters)'),
  email: z.string().email().describe('Valid email address'),
  age: z
    .number()
    .int()
    .min(18)
    .optional()
    .describe('Age in years (minimum 18)'),
  role: UserRoleSchema.default('user').describe('Access role'),
  address: AddressSchema.optional().describe('User postal address'),
});

// T3.4
export class CreateUserDto extends createZodDto(CreateUserSchema) {}

// T3.5 — Response schema includes generated id
const UserResponseSchema = z.object({
  id: z.string().uuid().describe('Unique user identifier'),
  name: z.string().describe('Full name'),
  email: z.string().email().describe('Email address'),
  age: z.number().int().optional().describe('Age in years'),
  role: UserRoleSchema.describe('Access role'),
  address: AddressSchema.optional().describe('User postal address'),
});

// T3.6
export class UserResponseDto extends createZodDto(UserResponseSchema) {}

// T3.7 — Query params for GET /users (coerce handles string → number from HTTP)
const ListUsersQuerySchema = z.object({
  page: z.coerce
    .number()
    .int()
    .min(1)
    .default(1)
    .describe('Page number (starts at 1)'),
  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(100)
    .default(20)
    .describe('Items per page (max 100)'),
  role: UserRoleSchema.optional().describe('Filter by role'),
});

// T3.8
export class ListUsersQueryDto extends createZodDto(ListUsersQuerySchema) {}
