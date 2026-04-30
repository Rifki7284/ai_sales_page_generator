import { PreviewProps } from "@/app/features/preview/types/previewProps";
import { TEMPLATES } from "@/lib/templates";
import { TemplateType } from "@/lib";

// ─── Inlined utils (mirrors your utility files) ───────────────────────────────

function isDark(id: TemplateType) {
  return id === "modern" || id === "startup";
}

function formatPrice(amount: number) {
  return new Intl.NumberFormat("id-ID").format(amount);
}

function getHeadingFont(id: TemplateType): string {
  switch (id) {
    case "elegant":
      return "'Playfair Display', Georgia, serif";
    case "bold":
      return "'Barlow Condensed', Impact, sans-serif";
    case "minimal":
      return "'DM Sans', sans-serif";
    default:
      return "'Syne', sans-serif";
  }
}

function getBodyFont(id: TemplateType): string {
  switch (id) {
    case "elegant":
      return "'Lato', sans-serif";
    case "bold":
      return "'Barlow', sans-serif";
    case "minimal":
      return "'DM Sans', sans-serif";
    default:
      return "'Manrope', sans-serif";
  }
}

function getGoogleFontsUrl(id: TemplateType): string {
  const map: Record<TemplateType, string> = {
    modern:
      "https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800;900&family=Manrope:wght@300;400;500;600;700;800&display=swap",
    minimal:
      "https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap",
    bold: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;900&family=Barlow:wght@400;500;600;700&display=swap",
    elegant:
      "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lato:wght@300;400;700&display=swap",
    startup:
      "https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800;900&family=Manrope:wght@300;400;500;600;700;800&display=swap",
  };
  return map[id];
}

interface Colors {
  background: string;
  primary: string;
  accent: string;
}

function getHeadingStyle(id: TemplateType): string {
  switch (id) {
    case "modern":
      return "font-size:clamp(2.2rem,4.5vw,3.8rem);font-weight:800;letter-spacing:-0.03em;line-height:1.1";
    case "minimal":
      return "font-size:clamp(1.9rem,3.8vw,3.2rem);font-weight:300;letter-spacing:-0.02em;line-height:1.15";
    case "bold":
      return "font-size:clamp(2.5rem,6vw,5rem);font-weight:900;letter-spacing:-0.01em;line-height:0.95;text-transform:uppercase";
    case "elegant":
      return "font-size:clamp(2rem,3.8vw,3.4rem);font-weight:700;letter-spacing:0.01em;line-height:1.2";
    case "startup":
      return "font-size:clamp(2.2rem,4.8vw,4rem);font-weight:800;letter-spacing:-0.04em;line-height:1.05";
  }
}

function getCtaStyle(id: TemplateType, colors: Colors): string {
  const base =
    "display:inline-block;text-decoration:none;cursor:pointer;border:none;transition:opacity 0.2s,transform 0.2s;";
  switch (id) {
    case "modern":
      return `${base}background:linear-gradient(135deg,${colors.primary},${colors.accent});border-radius:50px;padding:1rem 2.5rem;font-size:1.05rem;font-weight:600;letter-spacing:0.02em;color:#fff;`;
    case "minimal":
      return `${base}background:${colors.accent};border-radius:4px;padding:0.9rem 2.2rem;font-size:0.95rem;font-weight:500;letter-spacing:0.05em;text-transform:uppercase;color:#fff;`;
    case "bold":
      return `${base}background:${colors.accent};border-radius:0;padding:1.1rem 3rem;font-size:1.1rem;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;transform:skewX(-4deg);color:#fff;`;
    case "elegant":
      return `${base}background:transparent;border:1.5px solid ${colors.accent};color:${colors.accent};border-radius:2px;padding:1rem 2.8rem;font-size:0.95rem;font-weight:400;letter-spacing:0.15em;text-transform:uppercase;`;
    case "startup":
      return `${base}background:linear-gradient(90deg,${colors.primary},${colors.accent});border-radius:12px;padding:1rem 2.5rem;font-size:1rem;font-weight:600;color:#fff;`;
  }
}

function getCardStyle(id: TemplateType, colors: Colors, dark: boolean): string {
  const cardBg = dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)";
  const cardBorder = dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  switch (id) {
    case "modern":
      return `border-radius:16px;border:1px solid ${cardBorder};background:${cardBg};padding:2rem;`;
    case "minimal":
      return `border-top:2px solid ${colors.accent};padding:2rem 0;background:transparent;`;
    case "bold":
      return `border:3px solid ${colors.primary};border-radius:0;padding:1.8rem;background:white;`;
    case "elegant":
      return `border:1px solid oklch(0.85 0.04 259);border-radius:4px;padding:2.5rem;background:white;`;
    case "startup":
      return `border-radius:20px;border:1px solid ${cardBorder};background:${cardBg};padding:2rem;`;
  }
}

function getHeroStyle(id: TemplateType, colors: Colors): string {
  const base = "padding:7rem 0 6rem;position:relative;overflow:hidden;";
  switch (id) {
    case "modern":
      return `${base}background:linear-gradient(135deg,${colors.background} 0%,oklch(0.15 0.15 264) 50%,${colors.background} 100%);`;
    case "minimal":
      return `${base}background:${colors.background};border-bottom:1px solid rgba(0,0,0,0.08);padding:6rem 0 5rem;`;
    case "bold":
      return `${base}background:${colors.background};border-left:8px solid ${colors.primary};`;
    case "elegant":
      return `${base}background:linear-gradient(180deg,oklch(0.94 0.005 259) 0%,${colors.background} 100%);`;
    case "startup":
      return `${base}background:radial-gradient(ellipse at 60% 40%,oklch(0.25 0.15 264) 0%,${colors.background} 70%);`;
  }
}

function getProofStyle(id: TemplateType, dark: boolean): string {
  const cardBorder = dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const base = `padding:5rem 0;border-top:1px solid ${cardBorder};border-bottom:1px solid ${cardBorder};`;
  switch (id) {
    case "modern":
    case "startup":
      return `${base}background:linear-gradient(135deg,oklch(0.15 0.1 264) 0%,oklch(0.1 0.05 264) 100%);`;
    case "elegant":
      return `${base}background:oklch(0.96 0.005 259);`;
    default:
      return `${base}background:${dark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.03)"};`;
  }
}

function getIconStyle(id: TemplateType, accent: string): string {
  const radius = id === "bold" ? "0" : id === "startup" ? "8px" : "50%";
  return `width:28px;height:28px;flex-shrink:0;background:${accent};border-radius:${radius};display:flex;align-items:center;justify-content:center;color:#fff;font-size:0.8rem;font-weight:800;`;
}

// ─── Main generator ───────────────────────────────────────────────────────────

export function generateLandingHtml({
  templateId,
  content,
}: PreviewProps): string {
  const template = TEMPLATES[templateId];
  const colors = template.colors as Colors;
  const dark = isDark(templateId);
  const id = templateId;

  const textColor = dark ? "rgba(255,255,255,0.92)" : colors.primary;
  const mutedColor = dark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.5)";
  const cardBorder = dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const sectionBg = dark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)";

  const hFont = getHeadingFont(id);
  const bFont = getBodyFont(id);
  const hStyle = getHeadingStyle(id);
  const ctaS = getCtaStyle(id, colors);
  const cardS = getCardStyle(id, colors, dark);

  const sectionTitleExtra =
    id === "bold" ? "text-transform:uppercase;letter-spacing:-0.01em;" : "";
  const sectionTitleWeight = id === "elegant" ? 700 : id === "bold" ? 900 : 800;

  const { generated_content: gc, product_name } = content;

  // Headline: replace "AI Copywriting Tool" placeholder with accented product name
  const [headlineBefore, headlineAfter = ""] = gc.headline
    .replace("AI Copywriting Tool", "\u200B")
    .split("\u200B");

  const benefitsHtml = gc.benefits
    .map(
      (b, i) => `
    <div style="${cardS}display:flex;align-items:flex-start;gap:1rem;">
      <div style="${getIconStyle(id, colors.accent)}">${i + 1}</div>
      <span style="font-size:0.95rem;line-height:1.5;color:${textColor};">${b}</span>
    </div>`,
    )
    .join("\n");

  const featuresHtml = gc.features
    .map(
      (f, i) => `
    <div style="${cardS}position:relative;overflow:hidden;">
      <div style="font-family:${hFont};font-size:${id === "bold" ? "4rem" : "3rem"};font-weight:900;line-height:1;color:${colors.accent};opacity:0.15;margin-bottom:0.5rem;">0${i + 1}</div>
      <div style="font-family:${hFont};font-size:1.2rem;font-weight:700;margin-bottom:0.5rem;color:${textColor};${id === "bold" ? "text-transform:uppercase;letter-spacing:0.03em;" : ""}">${f.name}</div>
      <p style="font-size:0.9rem;color:${mutedColor};line-height:1.6;margin:0;">${f.description}</p>
    </div>`,
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${product_name}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="${getGoogleFontsUrl(id)}" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    a { text-decoration: none; }
    body {
      font-family: ${bFont};
      background: ${colors.background};
      color: ${textColor};
      font-size: 16px;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    .container { max-width: 1100px; margin: 0 auto; padding: 0 2rem; }
    .cta-btn:hover { opacity: 0.85; transform: translateY(-1px); }
  </style>
</head>
<body>

<!-- ── Nav ── -->
<nav style="padding:1.5rem 2rem;display:flex;justify-content:space-between;align-items:center;max-width:1100px;margin:0 auto;">
  <span style="font-family:${hFont};font-size:1.2rem;font-weight:700;color:${colors.accent};">${product_name}</span>
  <a href="${gc.cta.link}" class="cta-btn" style="${ctaS}padding:0.5rem 1.3rem;font-size:0.9rem;">${gc.cta.button_text}</a>
</nav>

<!-- ── Hero ── -->
<section style="${getHeroStyle(id, colors)}">
  <div class="container">
    <div style="display:inline-block;padding:0.35rem 1rem;background:${dark ? "rgba(255,255,255,0.1)" : `color-mix(in oklch,${colors.accent} 12%,transparent)`};border:1px solid ${dark ? "rgba(255,255,255,0.15)" : `color-mix(in oklch,${colors.accent} 30%,transparent)`};border-radius:50px;font-size:0.8rem;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:${colors.accent};margin-bottom:1.5rem;">
      ${product_name}
    </div>
    <h1 style="font-family:${hFont};${hStyle};max-width:820px;margin-bottom:1.5rem;color:${textColor};">
      ${headlineBefore}<em style="font-style:normal;color:${colors.accent};">${product_name}</em>${headlineAfter}
    </h1>
    <p style="font-size:clamp(1rem,2vw,1.2rem);color:${mutedColor};max-width:600px;margin-bottom:2.5rem;font-weight:${id === "elegant" ? 300 : 400};">
      ${gc.subheadline}
    </p>
    <a href="${gc.cta.link}" class="cta-btn" style="${ctaS}">${gc.cta.button_text}</a>
    <p style="margin-top:2.5rem;font-size:0.85rem;color:${mutedColor};">
      ★★★★★ &nbsp;<strong style="color:${colors.accent};">Ribuan pengguna aktif</strong> — tanpa kartu kredit
    </p>
  </div>
</section>

<!-- ── Benefits ── -->
<section style="padding:5rem 0;background:${sectionBg};">
  <div class="container">
    <div style="font-size:0.75rem;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;color:${colors.accent};margin-bottom:1rem;">Keunggulan</div>
    <h2 style="font-family:${hFont};font-size:clamp(1.8rem,3vw,2.5rem);font-weight:${sectionTitleWeight};line-height:1.15;margin-bottom:3rem;color:${textColor};${sectionTitleExtra}">Kenapa Pilih Kami?</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.2rem;">
      ${benefitsHtml}
    </div>
  </div>
</section>

<!-- ── Features ── -->
<section style="padding:5rem 0;">
  <div class="container">
    <div style="font-size:0.75rem;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;color:${colors.accent};margin-bottom:1rem;">Fitur Unggulan</div>
    <h2 style="font-family:${hFont};font-size:clamp(1.8rem,3vw,2.5rem);font-weight:${sectionTitleWeight};line-height:1.15;margin-bottom:3rem;color:${textColor};${sectionTitleExtra}">Apa yang Anda Dapatkan</h2>
    <p style="color:${mutedColor};max-width:540px;margin-bottom:0;">${gc.description}</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:2rem;margin-top:3rem;">
      ${featuresHtml}
    </div>
  </div>
</section>

<!-- ── Social Proof ── -->
<section style="${getProofStyle(id, dark)}">
  <div class="container">
    <p style="font-family:${id === "elegant" ? hFont : bFont};font-size:clamp(1.1rem,2.5vw,1.5rem);font-weight:${id === "elegant" ? 400 : 500};font-style:${id === "elegant" ? "italic" : "normal"};line-height:1.6;max-width:800px;margin:0 auto;text-align:center;color:${textColor};">
      <span style="font-size:3rem;color:${colors.accent};line-height:0;vertical-align:-0.4em;margin-right:0.15em;">"</span>
      ${gc.social_proof}
      <span style="font-size:3rem;color:${colors.accent};line-height:0;vertical-align:-0.4em;margin-left:0.15em;">"</span>
    </p>
  </div>
</section>

<!-- ── Pricing ── -->
<section style="padding:5rem 0;">
  <div class="container">
    <div style="font-size:0.75rem;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;color:${colors.accent};margin-bottom:1rem;text-align:center;">Harga</div>
    <h2 style="font-family:${hFont};font-size:clamp(1.8rem,3vw,2.5rem);font-weight:${sectionTitleWeight};line-height:1.15;margin-bottom:3rem;color:${textColor};${sectionTitleExtra}text-align:center;">Mulai Sekarang, Bayar Terjangkau</h2>
    <div style="${cardS}max-width:520px;margin:0 auto;padding:3rem;text-align:center;${!dark ? "box-shadow:0 8px 40px rgba(0,0,0,0.08);" : ""}">
      <p style="font-size:0.9rem;color:${mutedColor};margin-bottom:2rem;font-style:${id === "elegant" ? "italic" : "normal"};">${gc.unique_selling_point}</p>
      <div style="font-family:${hFont};font-size:clamp(2.5rem,6vw,4rem);font-weight:900;line-height:1;color:${colors.accent};">
        <span style="font-size:1.2rem;vertical-align:super;font-weight:700;">Rp</span>${formatPrice(gc.price.amount)}
      </div>
      <p style="font-size:0.9rem;color:${mutedColor};margin-top:0.5rem;margin-bottom:2rem;">${gc.price.unit}</p>
      <a href="${gc.cta.link}" class="cta-btn" style="${ctaS}display:block;width:100%;box-sizing:border-box;text-align:center;">${gc.cta.button_text}</a>
    </div>
  </div>
</section>

<!-- ── Footer ── -->
<footer style="padding:3rem 2rem;text-align:center;border-top:1px solid ${cardBorder};font-size:0.85rem;color:${mutedColor};">
  <p>© ${new Date().getFullYear()} <strong style="color:${colors.accent};">${product_name}</strong> — Semua hak dilindungi.</p>
</footer>

</body>
</html>`;
}
