# Vercel Deployment Guide for Otrujjah Perfume Store

## Required Environment Variables

For the application to work correctly on Vercel, you need to set the following environment variables in your Vercel project settings:

### Database Configuration
- `DB_HOST` - Your MySQL database host (e.g., your-database-server.com)
- `DB_USER` - Your MySQL database username
- `DB_PASSWORD` - Your MySQL database password
- `DB_NAME` - Your MySQL database name (perfume_store_db)

### Security Configuration
- `JWT_SECRET` - Secret key for JWT token generation (use a strong random string)

### Application Configuration
- `NODE_ENV` - Set to "production"

## Database Setup

1. You need a publicly accessible MySQL database (not localhost)
2. The database must be initialized with the schema from `perfume_store_database.sql`
3. The database must be accessible from Vercel's servers (check firewall settings)

## Deployment Steps

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Add the required environment variables in Vercel project settings
4. Deploy the project

## Common Issues

### Database Connection Failed
- Ensure your database is publicly accessible
- Verify all database environment variables are set correctly
- Check that your database allows connections from Vercel IP addresses

### Function Invocation Failed
- Check Vercel logs for specific error messages
- Ensure all required environment variables are set
- Verify the database connection

## Local Development vs Production

The application uses different configurations for development and production:

- Development: Uses localhost database settings by default
- Production: Uses environment variables for database settings

Make sure to set the environment variables correctly for your deployment target.