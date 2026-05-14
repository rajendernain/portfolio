import { swaggerSpec } from '@/lib/swagger';
import SwaggerUI from '@/components/SwaggerUI';

export const metadata = {
  title: 'API Documentation - Portfolio',
  description: 'Comprehensive API documentation for Portfolio Management System',
};

export default function ApiDocPage() {
  return (
    <section className="min-h-screen bg-background">
      <div className="container mx-auto py-8">
        <div className="mb-6">
          <h1 className="text-4xl font-bold mb-2">API Documentation</h1>
          <p className="text-muted-foreground">
            Comprehensive API documentation for Portfolio Management System. Explore all available endpoints, 
            request/response schemas, and authentication methods.
          </p>
        </div>
        <SwaggerUI spec={swaggerSpec} />
      </div>
    </section>
  );
}
