import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Portfolio API Documentation',
      version: '1.0.0',
      description: 'Comprehensive API documentation for Portfolio Management System',
      contact: {
        name: 'API Support',
        email: 'support@portfolio.com'
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server',
      },
      {
        url: 'https://your-production-domain.com',
        description: 'Production server',
      },
    ],
    components: {
      securitySchemes: {
        cookieAuth: {
          type: 'apiKey',
          in: 'cookie',
          name: 'token',
          description: 'JWT token stored in HTTP-only cookie'
        }
      },
      schemas: {
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string' },
            error: { type: 'string' }
          }
        },
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            username: { type: 'string' },
            email: { type: 'string', format: 'email' },
            full_name: { type: 'string' },
            isAdmin: { type: 'boolean' },
            isverified: { type: 'boolean' },
            twoFactorEnabled: { type: 'boolean' }
          }
        },
        LoginRequest: {
          type: 'object',
          required: ['password'],
          properties: {
            username: { type: 'string', minLength: 1, maxLength: 50 },
            email: { type: 'string', format: 'email', maxLength: 100 },
            password: { type: 'string', minLength: 1, maxLength: 100 }
          }
        },
        RegisterRequest: {
          type: 'object',
          required: ['username', 'email', 'password', 'full_name'],
          properties: {
            username: { type: 'string', minLength: 3, maxLength: 50 },
            email: { type: 'string', format: 'email', maxLength: 100 },
            password: { type: 'string', minLength: 6, maxLength: 100 },
            full_name: { type: 'string', minLength: 2, maxLength: 100 }
          }
        },
        About: {
          type: 'object',
          properties: {
            aboutId: { type: 'string' },
            title: { type: 'string' },
            description: { type: 'string' },
            content: { type: 'string' },
            userid: { type: 'string' }
          }
        },
        Achievement: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            title: { type: 'string' },
            description: { type: 'string' },
            date: { type: 'string', format: 'date' },
            icon: { type: 'string' }
          }
        },
        Blog: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            title: { type: 'string' },
            content: { type: 'string' },
            excerpt: { type: 'string' },
            author: { type: 'string' },
            publishedDate: { type: 'string', format: 'date-time' },
            tags: { type: 'array', items: { type: 'string' } }
          }
        },
        Certificate: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            title: { type: 'string' },
            issuer: { type: 'string' },
            issueDate: { type: 'string', format: 'date' },
            credentialId: { type: 'string' },
            credentialUrl: { type: 'string', format: 'uri' }
          }
        },
        Contact: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string', format: 'email' },
            message: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        Education: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            institution: { type: 'string' },
            degree: { type: 'string' },
            field: { type: 'string' },
            startDate: { type: 'string', format: 'date' },
            endDate: { type: 'string', format: 'date' },
            description: { type: 'string' }
          }
        },
        Experience: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            company: { type: 'string' },
            position: { type: 'string' },
            startDate: { type: 'string', format: 'date' },
            endDate: { type: 'string', format: 'date' },
            description: { type: 'string' },
            technologies: { type: 'array', items: { type: 'string' } }
          }
        },
        Hero: {
          type: 'object',
          properties: {
            heroId: { type: 'string' },
            title: { type: 'string' },
            subtitle: { type: 'string' },
            backgroundImage: { type: 'string' },
            ctaText: { type: 'string' },
            ctaLink: { type: 'string' }
          }
        },
        Project: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            title: { type: 'string' },
            description: { type: 'string' },
            technologies: { type: 'array', items: { type: 'string' } },
            githubUrl: { type: 'string', format: 'uri' },
            liveUrl: { type: 'string', format: 'uri' },
            images: { type: 'array', items: { type: 'string' } }
          }
        },
        Service: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            title: { type: 'string' },
            description: { type: 'string' },
            icon: { type: 'string' },
            price: { type: 'number' }
          }
        },
        Skill: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            category: { type: 'string' },
            proficiency: { type: 'number', minimum: 0, maximum: 100 }
          }
        }
      },
      responses: {
        UnauthorizedError: {
          description: 'Access token is missing or invalid',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error'
              }
            }
          }
        },
        NotFoundError: {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error'
              }
            }
          }
        },
        ValidationError: {
          description: 'Validation error',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error'
              }
            }
          }
        }
      }
    },
    tags: [
      { name: 'Authentication', description: 'User authentication and authorization' },
      { name: 'Portfolio - About', description: 'About section management' },
      { name: 'Portfolio - Achievements', description: 'Achievement management' },
      { name: 'Portfolio - Blog', description: 'Blog post management' },
      { name: 'Portfolio - Certificates', description: 'Certificate management' },
      { name: 'Portfolio - Contact', description: 'Contact form management' },
      { name: 'Portfolio - Education', description: 'Education records management' },
      { name: 'Portfolio - Experience', description: 'Work experience management' },
      { name: 'Portfolio - Hero', description: 'Hero section management' },
      { name: 'Portfolio - Projects', description: 'Project portfolio management' },
      { name: 'Portfolio - Services', description: 'Service offerings management' },
      { name: 'Portfolio - Skills', description: 'Skills management' },
      { name: 'Admin', description: 'Admin-only operations' },
      { name: 'Analytics', description: 'Visitor tracking and analytics' }
    ]
  },
  apis: ['./src/app/api/**/*.js', './src/lib/swagger-docs.js'], // Path to API route files and additional docs
};

export const swaggerSpec = swaggerJsdoc(options);
