// Documentation content - embedded directly for static deployment
export const docsContent: Record<string, string> = {
  'getting-started': `# Getting Started with Noormme

This guide shows you how to set up Noormme as a production-ready SQLite ORM, based on the real-world implementation in the DreamBeesArt application.

## Installation

\`\`\`bash
npm install noormme
\`\`\`

## Basic Setup

### 1. Database Configuration

Create a database configuration file:

\`\`\`typescript
// src/lib/db/noormme.ts
import { NOORMME } from 'noormme';

// Noormme configuration for SQLite
const db = new NOORMME({
  dialect: 'sqlite',
  connection: {
    database: './data/dreambeesart.db'
  },
  automation: {
    enableAutoOptimization: true,     // Auto-optimize SQLite settings
    enableIndexRecommendations: true, // Generate index suggestions
    enableQueryAnalysis: true,        // Analyze query patterns
    enableMigrationGeneration: true   // Auto-generate migrations
  },
  performance: {
    enableCaching: true,              // Enable intelligent caching
    enableBatchOperations: true,      // Optimize batch operations
    maxCacheSize: 1000               // Maximum cache entries
  },
  optimization: {
    enableWALMode: true,             // Enable WAL mode for better concurrency
    enableForeignKeys: true,         // Enable foreign key constraints
    cacheSize: -64000,               // 64MB cache size
    synchronous: 'NORMAL',           // Synchronous mode
    tempStore: 'MEMORY'              // Use memory for temp storage
  }
});
\`\`\`

### 2. Database Initialization

\`\`\`typescript
// Initialize database
let dbInitialized = false;

export async function initializeDatabase() {
  if (dbInitialized) {
    return; // Already initialized
  }

  try {
    await db.initialize();
    dbInitialized = true;
    console.log('✅ Database initialized successfully with Noormme');
  } catch (error) {
    console.error('❌ Failed to initialize database:', error);
    throw error;
  }
}
\`\`\`

### 3. Export Database Utilities

\`\`\`typescript
// Export the Noormme instance
export { db };

// Export convenience methods for repositories
export const getRepository = (tableName: string) => db.getRepository(tableName);

// Export Kysely instance for complex queries
export const getKysely = () => db.getKysely();

// Export schema info for type generation
export const getSchemaInfo = () => db.getSchemaInfo();

// Export optimization recommendations
export const getOptimizationRecommendations = () => db.getSQLiteOptimizations();
\`\`\`

## Configuration Options

### Connection Settings

\`\`\`typescript
connection: {
  database: './data/dreambeesart.db'  // SQLite database file path
}
\`\`\`

### Automation Features

\`\`\`typescript
automation: {
  enableAutoOptimization: true,     // Auto-optimize SQLite settings
  enableIndexRecommendations: true, // Generate index suggestions
  enableQueryAnalysis: true,        // Analyze query patterns
  enableMigrationGeneration: true   // Auto-generate migrations
}
\`\`\`

### Performance Optimization

\`\`\`typescript
performance: {
  enableCaching: true,              // Enable intelligent caching
  enableBatchOperations: true,      // Optimize batch operations
  maxCacheSize: 1000               // Maximum cache entries
}
\`\`\`

### SQLite Optimization

\`\`\`typescript
optimization: {
  enableWALMode: true,             // Enable WAL mode for better concurrency
  enableForeignKeys: true,         // Enable foreign key constraints
  cacheSize: -64000,               // 64MB cache size
  synchronous: 'NORMAL',           // Synchronous mode
  tempStore: 'MEMORY'              // Use memory for temp storage
}
\`\`\`

## Basic Usage

### Repository Pattern

\`\`\`typescript
import { getRepository } from './db/noormme';

// Get a repository for a table
const userRepo = getRepository('users');

// Basic CRUD operations
const user = await userRepo.findById('123');
const users = await userRepo.findAll({ limit: 10 });
const newUser = await userRepo.create(userData);
const updatedUser = await userRepo.update('123', updateData);
\`\`\`

### Kysely Integration

\`\`\`typescript
import { getKysely } from './db/noormme';

const kysely = getKysely();

// Complex queries with full type safety
const result = await kysely
  .selectFrom('users')
  .innerJoin('roles', 'roles.id', 'users.role_id')
  .selectAll()
  .where('users.active', '=', true)
  .execute();
\`\`\`

## Health Monitoring

### Health Check Function

\`\`\`typescript
export async function healthCheck() {
  try {
    const start = Date.now();
    
    // Test database connection with a simple query
    const usersRepo = db.getRepository('users');
    await usersRepo.findAll({ limit: 1 });
    
    const responseTime = Date.now() - start;
    
    return {
      healthy: true,
      responseTime,
      timestamp: new Date().toISOString(),
      connectionPool: getConnectionStats()
    };
  } catch (error) {
    console.error('Database health check failed:', error);
    return {
      healthy: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString(),
      connectionPool: getConnectionStats()
    };
  }
}
\`\`\`

### Connection Statistics

\`\`\`typescript
export function getConnectionStats() {
  return {
    database: 'SQLite',
    dialect: 'noormme',
    timestamp: new Date().toISOString(),
    status: dbInitialized ? 'connected' : 'disconnected'
  };
}
\`\`\`

## Next Steps

- [Repository Pattern](./02-repository-pattern.md) - Learn about CRUD operations and custom finders
- [Kysely Integration](./03-kysely-integration.md) - Complex queries and joins
- [Production Features](./04-production-features.md) - Health checks, monitoring, optimization
- [Real-World Examples](./05-real-world-examples.md) - Authentication, RBAC, caching examples`,

  'repository-pattern': `# Repository Pattern with Noormme

The repository pattern in Noormme provides a clean, type-safe interface for database operations. This guide shows how to use repositories effectively in production applications.

## Basic Repository Usage

### Getting a Repository

\`\`\`typescript
import { getRepository } from './db/noormme';

// Get repository for any table
const userRepo = getRepository('users');
const roleRepo = getRepository('roles');
const permissionRepo = getRepository('permissions');
\`\`\`

### CRUD Operations

#### Create

\`\`\`typescript
// Create a new user
const userData = {
  id: crypto.randomUUID(),
  name: 'John Doe',
  email: 'john@example.com',
  email_verified: new Date().toISOString(),
  image: 'https://example.com/avatar.jpg',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

const createdUser = await userRepo.create(userData);
\`\`\`

#### Read

\`\`\`typescript
// Find by ID
const user = await userRepo.findById('123');

// Find all with options
const users = await userRepo.findAll({ 
  limit: 10, 
  offset: 0 
});

// Find all users
const allUsers = await userRepo.findAll();
\`\`\`

#### Update

\`\`\`typescript
// Update user data
const updateData = {
  name: 'Jane Doe',
  updated_at: new Date().toISOString(),
};

const updatedUser = await userRepo.update('123', updateData);
\`\`\`

#### Delete

\`\`\`typescript
// Delete user (if supported by repository)
await userRepo.delete('123');
\`\`\`

## Custom Finder Methods

Based on the production implementation, Noormme repositories support custom finder methods:

### Email-based Finders

\`\`\`typescript
// Find users by email
const users = await userRepo.findManyByEmail('john@example.com');
const user = users && users.length > 0 ? users[0] : null;
\`\`\`

### Name-based Finders

\`\`\`typescript
// Find roles by name
const roles = await roleRepo.findManyByName('admin');
const role = roles && roles.length > 0 ? roles[0] : null;
\`\`\`

### User ID-based Finders

\`\`\`typescript
// Find user roles by user ID
const userRoles = await userRolesRepo.findManyByUserId('123');

// Find role permissions by role ID
const rolePermissions = await rolePermissionsRepo.findManyByRoleId('456');
\`\`\`

## Real-World Examples

### User Management

\`\`\`typescript
// src/lib/cached-db.ts
export class CachedDatabaseService {
  static async getUserById(userId: string): Promise<any | null> {
    const cacheKey = CacheUtils.userKey(userId, 'profile');
    const cached = await dbCache.get<any>('user-sessions', cacheKey);
    
    if (cached) return cached;

    const userRepo = getRepository('users');
    const user = await userRepo.findById(userId);
    
    if (user) {
      await dbCache.set('user-sessions', cacheKey, user);
    }
    
    return user || null;
  }

  static async getUserByEmail(email: string): Promise<any | null> {
    const cacheKey = \`user:email:\${email}\`;
    const cached = await dbCache.get<any>('user-sessions', cacheKey);
    
    if (cached) return cached;

    const userRepo = getRepository('users');
    const users = await userRepo.findManyByEmail(email);
    const user = users && users.length > 0 ? users[0] : null;
    
    if (user) {
      await dbCache.set('user-sessions', cacheKey, user);
      // Also cache by user ID
      await dbCache.set('user-sessions', CacheUtils.userKey(user.id, 'profile'), user);
    }
    
    return user || null;
  }
}
\`\`\`

### Role-Based Access Control

\`\`\`typescript
// src/lib/rbac.ts
export async function assignRoleToUser(userId: string, roleName: string): Promise<void> {
  const rolesRepo = getRepository('roles');
  const userRolesRepo = getRepository('user_roles');
  
  const roles = await rolesRepo.findManyByName(roleName);
  if (!roles || roles.length === 0) {
    throw new Error(\`Role '\${roleName}' not found\`);
  }
  
  const role = roles[0];
  
  // Check if user already has this role
  const existingUserRoles = await userRolesRepo.findManyByUserId(userId);
  const existingUserRole = existingUserRoles.find(ur => ur.role_id === role.id);
  
  if (!existingUserRole) {
    await userRolesRepo.create({
      id: randomUUID(),
      user_id: userId,
      role_id: role.id,
      created_at: new Date().toISOString(),
    });
  }
}

export async function createRole(name: string, description?: string, isSystem: boolean = false): Promise<string> {
  const id = randomUUID();
  const rolesRepo = getRepository('roles');
  
  await rolesRepo.create({ 
    id, 
    name, 
    description,
    is_system: isSystem,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  });
  
  return id;
}
\`\`\`

### Permission Management

\`\`\`typescript
export async function createPermission(
  name: string,
  description?: string,
  isSystem: boolean = false
): Promise<string> {
  const id = randomUUID();
  const permissionsRepo = getRepository('permissions');
  
  await permissionsRepo.create({ 
    id, 
    name, 
    description,
    is_system: isSystem,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  });
  
  return id;
}

export async function assignPermissionToRole(roleName: string, permissionName: string): Promise<void> {
  const rolesRepo = getRepository('roles');
  const permissionsRepo = getRepository('permissions');
  const rolePermissionsRepo = getRepository('role_permissions');
  
  const roles = await rolesRepo.findManyByName(roleName);
  const permissions = await permissionsRepo.findManyByName(permissionName);

  if (!roles || roles.length === 0) {
    throw new Error(\`Role '\${roleName}' not found\`);
  }
  
  if (!permissions || permissions.length === 0) {
    throw new Error(\`Permission '\${permissionName}' not found\`);
  }

  const role = roles[0];
  const permission = permissions[0];

  // Check if role already has this permission
  const existingRolePermissions = await rolePermissionsRepo.findManyByRoleId(role.id);
  const existing = existingRolePermissions.find(rp => rp.permission_id === permission.id);

  if (!existing) {
    await rolePermissionsRepo.create({
      id: randomUUID(),
      role_id: role.id,
      permission_id: permission.id,
      created_at: new Date().toISOString(),
    });
  }
}
\`\`\`

## Repository Method Reference

### Standard Methods

- \`findById(id: string)\` - Find a single record by ID
- \`findAll(options?: { limit?: number; offset?: number; where?: any })\` - Find multiple records
- \`create(data: any)\` - Create a new record
- \`update(id: string, data: any)\` - Update an existing record
- \`delete(id: string)\` - Delete a record (if supported)

### Custom Finder Methods

- \`findManyByEmail(email: string)\` - Find records by email field
- \`findManyByName(name: string)\` - Find records by name field
- \`findManyByUserId(userId: string)\` - Find records by user ID
- \`findManyByRoleId(roleId: string)\` - Find records by role ID

## Best Practices

### 1. Use Type Safety

\`\`\`typescript
// Define interfaces for your data
interface User {
  id: string;
  name: string;
  email: string;
  email_verified: string | null;
  image: string | null;
  created_at: string;
  updated_at: string;
}

// Use with repository
const userRepo = getRepository('users');
const user: User = await userRepo.findById('123');
\`\`\`

### 2. Implement Caching

\`\`\`typescript
// Cache frequently accessed data
const cacheKey = \`user:\${userId}\`;
const cached = await cache.get(cacheKey);

if (cached) return cached;

const user = await userRepo.findById(userId);
await cache.set(cacheKey, user);

return user;
\`\`\`

### 3. Handle Errors Gracefully

\`\`\`typescript
try {
  const user = await userRepo.findById(userId);
  if (!user) {
    throw new Error('User not found');
  }
  return user;
} catch (error) {
  console.error('Error fetching user:', error);
  throw error;
}
\`\`\`

### 4. Use Transactions for Complex Operations

\`\`\`typescript
// Use Kysely for transactions
const kysely = getKysely();

await kysely.transaction().execute(async (trx) => {
  // Multiple operations in a transaction
  await trx.insertInto('users').values(userData).execute();
  await trx.insertInto('user_roles').values(roleData).execute();
});
\`\`\`

## Next Steps

- [Kysely Integration](./03-kysely-integration.md) - Complex queries and joins
- [Production Features](./04-production-features.md) - Health checks, monitoring, optimization
- [Real-World Examples](./05-real-world-examples.md) - Authentication, RBAC, caching examples`,

  'kysely-integration': `# Kysely Integration

Noormme integrates seamlessly with Kysely for complex queries with full type safety.

## Complex Queries

\`\`\`typescript
import { getKysely } from './db/noormme';

const kysely = getKysely();

const result = await kysely
  .selectFrom('users')
  .innerJoin('roles', 'roles.id', 'users.role_id')
  .selectAll()
  .where('users.active', '=', true)
  .execute();
\`\`\`

## Transactions

\`\`\`typescript
await kysely.transaction().execute(async (trx) => {
  await trx.insertInto('users').values(userData).execute();
  await trx.insertInto('user_roles').values(roleData).execute();
});
\`\`\`

## Type Safety

Kysely provides full TypeScript support for your queries, ensuring type safety at compile time.`,

  'production-features': `# Production Features

Noormme includes several features designed for production use.

## Performance Optimization

### Caching
\`\`\`typescript
const db = new NOORMME({
  performance: {
    enableCaching: true,
    maxCacheSize: 1000
  }
});
\`\`\`

### SQLite Optimization
\`\`\`typescript
const db = new NOORMME({
  optimization: {
    enableWALMode: true,
    enableForeignKeys: true,
    cacheSize: -64000
  }
});
\`\`\`

## Health Monitoring

\`\`\`typescript
export async function healthCheck() {
  try {
    const start = Date.now();
    await db.getRepository('users').findAll({ limit: 1 });
    const responseTime = Date.now() - start;
    
    return {
      healthy: true,
      responseTime,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    return {
      healthy: false,
      error: error.message,
      timestamp: new Date().toISOString()
    };
  }
}
\`\`\``,

  'real-world-examples': `# Real-World Examples

Examples of using Noormme in production applications.

## Authentication Integration

\`\`\`typescript
// NextAuth adapter
export async function getUserByEmail(email: string) {
  const userRepo = getRepository('users');
  const users = await userRepo.findManyByEmail(email);
  return users && users.length > 0 ? users[0] : null;
}
\`\`\`

## RBAC System

\`\`\`typescript
export async function assignRoleToUser(userId: string, roleName: string) {
  const rolesRepo = getRepository('roles');
  const userRolesRepo = getRepository('user_roles');
  
  const roles = await rolesRepo.findManyByName(roleName);
  if (!roles || roles.length === 0) {
    throw new Error(\`Role '\${roleName}' not found\`);
  }
  
  const role = roles[0];
  await userRolesRepo.create({
    id: randomUUID(),
    user_id: userId,
    role_id: role.id,
    created_at: new Date().toISOString()
  });
}
\`\`\`

## Caching Strategy

\`\`\`typescript
export class CachedDatabaseService {
  static async getUserById(userId: string) {
    const cacheKey = \`user:\${userId}\`;
    const cached = await cache.get(cacheKey);
    
    if (cached) return cached;

    const userRepo = getRepository('users');
    const user = await userRepo.findById(userId);
    
    if (user) {
      await cache.set(cacheKey, user);
    }
    
    return user;
  }
}
\`\`\``,

  'configuration-reference': `# Configuration Reference

Complete reference for all Noormme configuration options.

## Connection Settings

\`\`\`typescript
connection: {
  database: './data/app.db'  // SQLite database file path
}
\`\`\`

## Automation Features

\`\`\`typescript
automation: {
  enableAutoOptimization: true,     // Auto-optimize SQLite settings
  enableIndexRecommendations: true, // Generate index suggestions
  enableQueryAnalysis: true,        // Analyze query patterns
  enableMigrationGeneration: true   // Auto-generate migrations
}
\`\`\`

## Performance Settings

\`\`\`typescript
performance: {
  enableCaching: true,              // Enable intelligent caching
  enableBatchOperations: true,      // Optimize batch operations
  maxCacheSize: 1000               // Maximum cache entries
}
\`\`\`

## SQLite Optimization

\`\`\`typescript
optimization: {
  enableWALMode: true,             // Enable WAL mode for better concurrency
  enableForeignKeys: true,         // Enable foreign key constraints
  cacheSize: -64000,               // 64MB cache size
  synchronous: 'NORMAL',           // Synchronous mode
  tempStore: 'MEMORY'              // Use memory for temp storage
}
\`\`\``,

  'api-reference': `# API Reference

Complete API documentation for Noormme.

## Repository Methods

### Standard Methods
- \`findById(id: string)\` - Find a single record by ID
- \`findAll(options?)\` - Find multiple records
- \`create(data: any)\` - Create a new record
- \`update(id: string, data: any)\` - Update an existing record
- \`delete(id: string)\` - Delete a record

### Custom Finder Methods
- \`findManyByEmail(email: string)\` - Find records by email field
- \`findManyByName(name: string)\` - Find records by name field
- \`findManyByUserId(userId: string)\` - Find records by user ID
- \`findManyByRoleId(roleId: string)\` - Find records by role ID

## Kysely Methods

### Query Building
- \`selectFrom(table)\` - Start a select query
- \`insertInto(table)\` - Start an insert query
- \`updateTable(table)\` - Start an update query
- \`deleteFrom(table)\` - Start a delete query

### Joins
- \`innerJoin(table, on)\` - Inner join
- \`leftJoin(table, on)\` - Left join
- \`rightJoin(table, on)\` - Right join

## Utility Functions
- \`getSchemaInfo()\` - Get database schema information
- \`getOptimizationRecommendations()\` - Get SQLite optimization tips`,

  'troubleshooting': `# Troubleshooting

Common issues and solutions when using Noormme.

## Common Issues

### Database Connection Errors
\`\`\`typescript
// Ensure database file exists and is writable
const db = new NOORMME({
  connection: {
    database: './data/app.db'  // Check file path and permissions
  }
});
\`\`\`

### Performance Issues
1. Enable caching: \`enableCaching: true\`
2. Use WAL mode: \`enableWALMode: true\`
3. Optimize cache size: \`cacheSize: -64000\`

### Migration Issues
\`\`\`typescript
// Ensure proper initialization order
await db.initialize();
// Then run migrations
await db.runMigrations();
\`\`\`

## Performance Optimization

### Index Recommendations
- Use \`enableIndexRecommendations: true\` to get suggestions
- Monitor query patterns with \`enableQueryAnalysis: true\`

### Caching Strategy
- Set appropriate \`maxCacheSize\` based on your data
- Use batch operations when possible

## Getting Help

If you encounter issues not covered here:
1. Check the GitHub issues
2. Review the API reference
3. Test with a minimal example`
};