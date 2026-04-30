/**
 * Application Configuration
 * Update these values to match your Laravel backend setup
 */

export const config = {
  // Laravel API Base URL
  // For local development: http://localhost:8000/api
  // For production: https://your-domain.com/api
  apiBaseUrl: process.env.NEXT_PUBLIC_LARAVEL_API_URL || "http://localhost:8000/api",

  // NextAuth Configuration
  nextAuth: {
    secret: process.env.NEXTAUTH_SECRET || "your-secret-key-here",
    url: process.env.NEXTAUTH_URL || "http://localhost:3000",
  },

  // AI/LLM Configuration (for sales page generation)
  // This will be called on your Laravel backend
  llm: {
    provider: process.env.NEXT_PUBLIC_LLM_PROVIDER || "openai",
    model: process.env.NEXT_PUBLIC_LLM_MODEL || "gpt-4",
  },

  // App Configuration
  app: {
    name: "SalesAI",
    description: "AI-Powered Sales Page Generator",
  },
};

/**
 * Expected Laravel API Endpoints
 * 
 * POST /api/auth/register
 *   - Body: { name, email, password, password_confirmation }
 *   - Response: { user: { id, name, email }, token }
 * 
 * POST /api/auth/login
 *   - Body: { email, password }
 *   - Response: { user: { id, name, email }, token }
 * 
 * POST /api/pages/generate
 *   - Body: { name, description, features[], targetAudience, price, usp }
 *   - Response: { headline, subHeadline, description, benefits[], features[], socialProof, price, ctaText, ctaDescription }
 * 
 * GET /api/pages
 *   - Headers: Authorization: Bearer <token>
 *   - Response: { pages: [{ id, title, productName, createdAt, updatedAt }] }
 * 
 * GET /api/pages/:id
 *   - Headers: Authorization: Bearer <token>
 *   - Response: { id, content, productName, createdAt, updatedAt }
 * 
 * POST /api/pages
 *   - Headers: Authorization: Bearer <token>
 *   - Body: { productName, title, content, productData }
 *   - Response: { id, ... }
 * 
 * PUT /api/pages/:id
 *   - Headers: Authorization: Bearer <token>
 *   - Body: { content }
 *   - Response: { id, ... }
 * 
 * DELETE /api/pages/:id
 *   - Headers: Authorization: Bearer <token>
 *   - Response: { success: true }
 * 
 * POST /api/pages/:id/regenerate/:section
 *   - Headers: Authorization: Bearer <token>
 *   - Response: { content: { ... } }
 */
