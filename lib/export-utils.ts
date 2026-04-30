/**
 * Export utilities for generating standalone HTML files and other formats
 */

interface SalesPageData {
  headline: string;
  subHeadline: string;
  description: string;
  benefits: string[];
  features: Array<{
    name: string;
    description: string;
  }>;
  socialProof: string;
  price: string;
  ctaText: string;
  ctaDescription?: string;
}

/**
 * Generate a standalone HTML file from sales page data
 */
export function generateStandaloneHTML(pageData: SalesPageData, productName: string = "Sales Page"): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(pageData.headline)}</title>
    <meta name="description" content="${escapeHtml(pageData.subHeadline)}">
    <meta name="theme-color" content="#1e293b">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        html {
            scroll-behavior: smooth;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            line-height: 1.6;
            color: #1f2937;
            background: #ffffff;
        }
        
        .container {
            max-width: 64rem;
            margin: 0 auto;
            padding: 0 1rem;
        }
        
        /* Hero Section */
        .hero {
            background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
            padding: 6rem 1rem;
            text-align: center;
            border-bottom: 1px solid #e2e8f0;
        }
        
        .hero h1 {
            font-size: clamp(2rem, 5vw, 3.5rem);
            font-weight: 800;
            margin-bottom: 1.5rem;
            line-height: 1.2;
            background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .hero p {
            font-size: clamp(1.1rem, 3vw, 1.5rem);
            color: #64748b;
            margin-bottom: 2.5rem;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
            line-height: 1.8;
        }
        
        .cta-button {
            display: inline-block;
            background: linear-gradient(135deg, #9333ea 0%, #7e22ce 100%);
            color: white;
            padding: 1rem 2.5rem;
            border-radius: 0.5rem;
            text-decoration: none;
            font-weight: 700;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            border: none;
            cursor: pointer;
            font-size: 1rem;
            box-shadow: 0 10px 25px rgba(147, 51, 234, 0.3);
        }
        
        .cta-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 15px 35px rgba(147, 51, 234, 0.4);
        }
        
        .cta-button:active {
            transform: translateY(0);
        }
        
        .cta-button.secondary {
            background: white;
            color: #9333ea;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
        
        .cta-button.secondary:hover {
            background: #f8fafc;
        }
        
        /* Description Section */
        .description {
            padding: 5rem 1rem;
            background: #ffffff;
        }
        
        .description p {
            font-size: 1.125rem;
            color: #475569;
            line-height: 1.8;
            margin: 0 auto;
            max-width: 700px;
        }
        
        /* Section Headers */
        h2 {
            font-size: clamp(1.8rem, 4vw, 2.5rem);
            font-weight: 800;
            margin-bottom: 3rem;
            text-align: center;
            color: #1e293b;
            letter-spacing: -1px;
        }
        
        /* Benefits Section */
        .benefits {
            background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%);
            padding: 5rem 1rem;
            border-top: 1px solid #e5e7eb;
        }
        
        .benefits-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 2rem;
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .benefit-item {
            display: flex;
            gap: 1.5rem;
            background: white;
            padding: 2rem;
            border-radius: 0.75rem;
            border: 1px solid #e5e7eb;
            transition: all 0.3s ease;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        }
        
        .benefit-item:hover {
            border-color: #9333ea;
            box-shadow: 0 4px 12px rgba(147, 51, 234, 0.1);
            transform: translateY(-2px);
        }
        
        .benefit-icon {
            flex-shrink: 0;
            width: 2.5rem;
            height: 2.5rem;
            background: linear-gradient(135deg, #9333ea 0%, #7e22ce 100%);
            color: white;
            border-radius: 0.5rem;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            font-size: 1.5rem;
        }
        
        .benefit-text p {
            font-size: 1.1rem;
            font-weight: 700;
            color: #1e293b;
            margin: 0;
        }
        
        /* Features Section */
        .features {
            padding: 5rem 1rem;
            background: white;
            border-top: 1px solid #e2e8f0;
        }
        
        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .feature-card {
            background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
            border: 1px solid #e2e8f0;
            border-radius: 0.75rem;
            padding: 2.5rem;
            transition: all 0.3s ease;
        }
        
        .feature-card:hover {
            border-color: #9333ea;
            box-shadow: 0 10px 30px rgba(147, 51, 234, 0.15);
            transform: translateY(-4px);
        }
        
        .feature-card h3 {
            font-size: 1.3rem;
            font-weight: 700;
            margin-bottom: 0.75rem;
            color: #1e293b;
        }
        
        .feature-card p {
            color: #64748b;
            line-height: 1.7;
        }
        
        /* Social Proof Section */
        .social-proof {
            background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%);
            padding: 5rem 1rem;
            text-align: center;
            border-top: 1px solid #e9d5ff;
            border-bottom: 1px solid #e9d5ff;
        }
        
        .social-proof blockquote {
            font-size: 1.3rem;
            font-style: italic;
            color: #4b5563;
            border-left: 4px solid #9333ea;
            padding-left: 2rem;
            margin: 2rem auto 0;
            max-width: 700px;
            text-align: left;
            font-weight: 500;
            line-height: 1.8;
        }
        
        /* Pricing Section */
        .pricing {
            padding: 5rem 1rem;
            background: white;
            border-top: 1px solid #e2e8f0;
        }
        
        .pricing-card {
            background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
            border: 2px solid #e2e8f0;
            border-radius: 1rem;
            padding: 3rem 2rem;
            max-width: 450px;
            margin: 2rem auto;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        }
        
        .price {
            font-size: 3.5rem;
            font-weight: 800;
            margin-bottom: 1.5rem;
            background: linear-gradient(135deg, #9333ea 0%, #7e22ce 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        /* CTA Section */
        .cta {
            background: linear-gradient(135deg, #9333ea 0%, #6366f1 100%);
            color: white;
            padding: 5rem 1rem;
            text-align: center;
            border-top: 1px solid #7e22ce;
        }
        
        .cta h2 {
            font-size: clamp(2rem, 4vw, 2.5rem);
            font-weight: 800;
            margin-bottom: 1.5rem;
            color: white;
            letter-spacing: -1px;
        }
        
        .cta p {
            font-size: 1.125rem;
            margin-bottom: 2rem;
            color: rgba(255, 255, 255, 0.9);
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
        }
        
        /* Footer */
        footer {
            background: #0f172a;
            color: #94a3b8;
            padding: 3rem 1rem;
            text-align: center;
            border-top: 1px solid #1e293b;
        }
        
        footer p {
            margin: 0;
            font-size: 0.95rem;
        }
        
        /* Responsive Design */
        @media (max-width: 768px) {
            .hero {
                padding: 4rem 1rem;
            }
            
            .hero h1 {
                font-size: 2rem;
                margin-bottom: 1rem;
            }
            
            .hero p {
                font-size: 1.1rem;
                margin-bottom: 2rem;
            }
            
            .benefits-grid,
            .features-grid {
                grid-template-columns: 1fr;
            }
            
            h2 {
                font-size: 1.8rem;
                margin-bottom: 2rem;
            }
            
            .price {
                font-size: 2.5rem;
            }
            
            .cta h2 {
                font-size: 1.8rem;
            }
        }
        
        @media print {
            * {
                box-shadow: none !important;
                text-shadow: none !important;
            }
        }
    </style>
</head>
<body>
    <!-- Hero Section -->
    <section class="hero">
        <div class="container">
            <h1>${escapeHtml(pageData.headline)}</h1>
            <p>${escapeHtml(pageData.subHeadline)}</p>
            <button class="cta-button">${escapeHtml(pageData.ctaText)}</button>
        </div>
    </section>
    
    <!-- Description -->
    <section class="description">
        <div class="container">
            <p>${escapeHtml(pageData.description)}</p>
        </div>
    </section>
    
    ${pageData.benefits && pageData.benefits.length > 0 ? `
    <!-- Benefits -->
    <section class="benefits">
        <div class="container">
            <h2>Why Choose Us?</h2>
            <div class="benefits-grid">
                ${pageData.benefits.map((benefit: string) => `
                <div class="benefit-item">
                    <div class="benefit-icon">✓</div>
                    <div class="benefit-text">
                        <p>${escapeHtml(benefit)}</p>
                    </div>
                </div>
                `).join('')}
            </div>
        </div>
    </section>
    ` : ''}
    
    ${pageData.features && pageData.features.length > 0 ? `
    <!-- Features -->
    <section class="features">
        <div class="container">
            <h2>Powerful Features</h2>
            <div class="features-grid">
                ${pageData.features.map((feature: any) => `
                <div class="feature-card">
                    <h3>${escapeHtml(feature.name)}</h3>
                    <p>${escapeHtml(feature.description)}</p>
                </div>
                `).join('')}
            </div>
        </div>
    </section>
    ` : ''}
    
    ${pageData.socialProof ? `
    <!-- Social Proof -->
    <section class="social-proof">
        <div class="container">
            <h2>Trusted by Industry Leaders</h2>
            <blockquote>"${escapeHtml(pageData.socialProof)}"</blockquote>
        </div>
    </section>
    ` : ''}
    
    <!-- Pricing -->
    <section class="pricing">
        <div class="container">
            <h2>Simple, Transparent Pricing</h2>
            <div class="pricing-card">
                <div class="price">${escapeHtml(pageData.price)}</div>
                <button class="cta-button">Get Started Now</button>
            </div>
        </div>
    </section>
    
    <!-- CTA -->
    <section class="cta">
        <div class="container">
            <h2>${escapeHtml(pageData.ctaDescription || "Ready to transform your business?")}</h2>
            <button class="cta-button secondary">${escapeHtml(pageData.ctaText)}</button>
        </div>
    </section>
    
    <!-- Footer -->
    <footer>
        <p>&copy; 2024 ${escapeHtml(productName)}. All rights reserved.</p>
    </footer>
    
    <script>
        document.querySelectorAll('.cta-button').forEach(button => {
            button.addEventListener('click', function() {
                alert('CTA Button clicked! Implement your conversion action here.');
            });
        });
    </script>
</body>
</html>`;
}

/**
 * Download HTML file to user's browser
 */
export function downloadHTML(html: string, filename: string): void {
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename.endsWith(".html") ? filename : `${filename}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Copy HTML to clipboard
 */
export function copyToClipboard(html: string): Promise<void> {
  return navigator.clipboard.writeText(html);
}

/**
 * Generate a formatted filename
 */
export function generateFilename(productName: string): string {
  const timestamp = new Date().toISOString().split("T")[0];
  const sanitized = productName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${sanitized}-${timestamp}.html`;
}

/**
 * Escape HTML special characters
 */
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

/**
 * Open HTML in a new window (preview)
 */
export function previewInNewWindow(html: string, title: string = "Sales Page Preview"): void {
  const newWindow = window.open("");
  if (newWindow) {
    newWindow.document.write(html);
    newWindow.document.title = title;
    newWindow.document.close();
  }
}
