// Documentation content - embedded directly for static deployment
export const docsContent: Record<string, string> = {};

// Load documentation files at build time
const loadDocs = () => {
  try {
    // These will be populated by the build process
    // For now, we'll use fallback content
    docsContent['getting-started'] = getFallbackContent('getting-started');
    docsContent['repository-pattern'] = getFallbackContent('repository-pattern');
    docsContent['kysely-integration'] = getFallbackContent('kysely-integration');
    docsContent['production-features'] = getFallbackContent('production-features');
    docsContent['real-world-examples'] = getFallbackContent('real-world-examples');
    docsContent['configuration-reference'] = getFallbackContent('configuration-reference');
    docsContent['api-reference'] = getFallbackContent('api-reference');
    docsContent['troubleshooting'] = getFallbackContent('troubleshooting');
  } catch (error) {
    console.error('Error loading documentation:', error);
  }
};

const getFallbackContent = (section: string): string => {
  const contentMap: Record<string, string> = {
    'getting-started': `# Getting Started with Noormme

This guide shows you how to set up Noormme as a production-ready SQLite ORM.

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

const db = new NOORMME({
  dialect: 'sqlite',
  connection: {
    database: './data/app.db'
  },
  automation: {
    enableAutoOptimization: true,
    enableIndexRecommendations: true,
    enableQueryAnalysis: true,
    enableMigrationGeneration: true
  }
});
\`\`\`

## Next Steps

Continue to the next section to learn more about Noormme's features.`,

    'repository-pattern': `# Repository Pattern with Noormme

The repository pattern in Noormme provides a clean, type-safe interface for database operations.

## Basic Repository Usage

### Getting a Repository

\`\`\`typescript
import { getRepository } from './db/noormme';

const userRepo = getRepository('users');
const roleRepo = getRepository('roles');
\`\`\`

### CRUD Operations

#### Create
\`\`\`typescript
const userData = {
  id: crypto.randomUUID(),
  name: 'John Doe',
  email: 'john@example.com'
};

const createdUser = await userRepo.create(userData);
\`\`\`

#### Read
\`\`\`typescript
const user = await userRepo.findById('123');
const users = await userRepo.findAll({ limit: 10 });
\`\`\`

## Best Practices

1. Use Type Safety
2. Implement Caching
3. Handle Errors Gracefully
4. Use Transactions for Complex Operations`,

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

  return contentMap[section] || `# ${section.charAt(0).toUpperCase() + section.slice(1).replace('-', ' ')}

Documentation content for this section is being loaded...`;
};

// Initialize docs loading
loadDocs();

export const getDocContent = (section: string, subsection?: string): string => {
  const content = docsContent[section];
  if (!content) {
    return `# ${section.charAt(0).toUpperCase() + section.slice(1).replace('-', ' ')}

This is the documentation content for ${subsection || section}.

## Overview

Documentation content is being loaded...

## Getting Started

To get started with this section, please wait for the content to load or check back later.

## Next Steps

Continue exploring the documentation to learn more about the features.`;
  }
  return content;
};

export const searchDocs = (query: string): string[] => {
  const results: string[] = [];
  const searchTerm = query.toLowerCase();
  
  Object.entries(docsContent).forEach(([section, content]) => {
    if (content.toLowerCase().includes(searchTerm)) {
      results.push(section);
    }
  });
  
  return results;
};
