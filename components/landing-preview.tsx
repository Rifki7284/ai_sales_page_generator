import { PreviewProps } from "@/app/features/preview/types/previewProps";
import formatPrice from "@/app/features/preview/utils/formatPrice";
import getCardStyle from "@/app/features/preview/utils/getCardStyle";
import getCtaStyle from "@/app/features/preview/utils/getCtaStyle";
import getBodyFont from "@/app/features/preview/utils/getFontBody";
import getHeadingFont from "@/app/features/preview/utils/getHeadingFont";
import getHeadingStyle from "@/app/features/preview/utils/getHeadingStyle";
import getHeroStyle from "@/app/features/preview/utils/getHeroStyle";
import getIconStyle from "@/app/features/preview/utils/getIconStyle";
import getProofStyle from "@/app/features/preview/utils/getProofStyle";
import isDark from "@/app/features/preview/utils/isDark";
import { TEMPLATES } from "@/lib/templates";

const LandingPreview = ({ templateId, content }: PreviewProps) => {
  const template = TEMPLATES[templateId];
  const { colors } = template;
  const dark = isDark(templateId);

  const textColor = dark ? "rgba(255,255,255,0.92)" : colors.primary;
  const mutedColor = dark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.5)";
  const cardBorder = dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const sectionBg = dark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)";

  const hFont = getHeadingFont(templateId);
  const bFont = getBodyFont(templateId);
  const hStyle = getHeadingStyle(templateId);
  const ctaS = getCtaStyle(templateId, colors);
  const cardS = getCardStyle(templateId, colors);

  const container: React.CSSProperties = {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "0 2rem",
  };
  const section: React.CSSProperties = { padding: "5rem 0" };
  const labelStyle: React.CSSProperties = {
    fontSize: "0.75rem",
    fontWeight: 700,
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    color: colors.accent,
    marginBottom: "1rem",
  };
  const sectionTitleStyle: React.CSSProperties = {
    fontFamily: hFont,
    fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
    fontWeight:
      templateId === "elegant" ? 700 : templateId === "bold" ? 900 : 800,
    lineHeight: 1.15,
    marginBottom: "3rem",
    color: textColor,
    ...(templateId === "bold"
      ? { textTransform: "uppercase", letterSpacing: "-0.01em" }
      : {}),
  };

  return (
    <div
      style={{
        fontFamily: bFont,
        background: colors.background,
        color: textColor,
        fontSize: 16,
        lineHeight: 1.6,
        WebkitFontSmoothing: "antialiased",
      }}
    >
      {/* ── Nav ── */}
      <nav
        style={{
          padding: "1.5rem 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: 1100,
          margin: "0 auto",
        }}
      >
        <span
          style={{
            fontFamily: hFont,
            fontSize: "1.2rem",
            fontWeight: 700,
            color: colors.accent,
          }}
        >
          {content.product_name}
        </span>
        <a
          href={`${content.generated_content.cta.link}`}
          style={{ ...ctaS, padding: "0.5rem 1.3rem", fontSize: "0.9rem" }}
        >
          {content.generated_content.cta.button_text}
        </a>
      </nav>

      {/* ── Hero ── */}
      <section style={getHeroStyle(templateId, colors)}>
        <div style={container}>
          {/* Badge */}
          <div
            style={{
              display: "inline-block",
              padding: "0.35rem 1rem",
              background: dark
                ? "rgba(255,255,255,0.1)"
                : `color-mix(in oklch, ${colors.accent} 12%, transparent)`,
              border: `1px solid ${dark ? "rgba(255,255,255,0.15)" : `color-mix(in oklch, ${colors.accent} 30%, transparent)`}`,
              borderRadius: "50px",
              fontSize: "0.8rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: colors.accent,
              marginBottom: "1.5rem",
            }}
          >
            {content.product_name}
          </div>
          <h1
            style={{
              fontFamily: hFont,
              ...hStyle,
              maxWidth: 820,
              marginBottom: "1.5rem",
              color: textColor,
            }}
          >
            {content.generated_content.headline
              .replace("AI Copywriting Tool", `\u200B`)
              .split("\u200B")
              .map((part, i) =>
                i === 0 ? (
                  <span key={i}>
                    {part}
                    <em style={{ fontStyle: "normal", color: colors.accent }}>
                      {content.product_name}
                    </em>
                  </span>
                ) : (
                  <span key={i}>{part}</span>
                ),
              )}
          </h1>

          {/* Sub */}
          <p
            style={{
              fontSize: "clamp(1rem, 2vw, 1.2rem)",
              color: mutedColor,
              maxWidth: 600,
              marginBottom: "2.5rem",
              fontWeight: templateId === "elegant" ? 300 : 400,
            }}
          >
            {content.generated_content.subheadline}
          </p>

          {/* CTA */}
          <a href={`${content.generated_content.cta.link}`} style={ctaS}>
            {content.generated_content.cta.button_text}
          </a>

          {/* Proof */}
          <p
            style={{
              marginTop: "2.5rem",
              fontSize: "0.85rem",
              color: mutedColor,
            }}
          >
            ★★★★★ &nbsp;
            <strong style={{ color: colors.accent }}>
              Ribuan pengguna aktif
            </strong>{" "}
            — tanpa kartu kredit
          </p>
        </div>
      </section>

      {/* ── Benefits ── */}
      <section style={{ ...section, background: sectionBg }}>
        <div style={container}>
          <div style={labelStyle}>Keunggulan</div>
          <h2 style={sectionTitleStyle}>Kenapa Pilih Kami?</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "1.2rem",
            }}
          >
            {content.generated_content.benefits.map((b, i) => (
              <div
                key={i}
                style={{
                  ...cardS,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                }}
              >
                <div style={getIconStyle(templateId, colors.accent)}>
                  {i + 1}
                </div>
                <span
                  style={{
                    fontSize: "0.95rem",
                    lineHeight: 1.5,
                    color: textColor,
                  }}
                >
                  {b}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section style={section}>
        <div style={container}>
          <div style={labelStyle}>Fitur Unggulan</div>
          <h2 style={sectionTitleStyle}>Apa yang Anda Dapatkan</h2>
          <p style={{ color: mutedColor, maxWidth: 540, marginBottom: 0 }}>
            {content.generated_content.description}
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "2rem",
              marginTop: "3rem",
            }}
          >
            {content.generated_content.features.map((f, i) => (
              <div
                key={i}
                style={{ ...cardS, position: "relative", overflow: "hidden" }}
              >
                <div
                  style={{
                    fontFamily: hFont,
                    fontSize: templateId === "bold" ? "4rem" : "3rem",
                    fontWeight: 900,
                    lineHeight: 1,
                    color: colors.accent,
                    opacity: 0.15,
                    marginBottom: "0.5rem",
                  }}
                >
                  0{i + 1}
                </div>
                <div
                  style={{
                    fontFamily: hFont,
                    fontSize: "1.2rem",
                    fontWeight: 700,
                    marginBottom: "0.5rem",
                    color: textColor,
                    ...(templateId === "bold"
                      ? { textTransform: "uppercase", letterSpacing: "0.03em" }
                      : {}),
                  }}
                >
                  {f.name}
                </div>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: mutedColor,
                    lineHeight: 1.6,
                  }}
                >
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Social Proof ── */}
      <section style={getProofStyle(templateId)}>
        <div style={container}>
          <p
            style={{
              fontFamily: templateId === "elegant" ? hFont : bFont,
              fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
              fontWeight: templateId === "elegant" ? 400 : 500,
              fontStyle: templateId === "elegant" ? "italic" : "normal",
              lineHeight: 1.6,
              maxWidth: 800,
              margin: "0 auto",
              textAlign: "center",
              color: textColor,
            }}
          >
            <span
              style={{
                fontSize: "3rem",
                color: colors.accent,
                lineHeight: 0,
                verticalAlign: "-0.4em",
                marginRight: "0.15em",
              }}
            >
              "
            </span>
            {content.generated_content.social_proof}
            <span
              style={{
                fontSize: "3rem",
                color: colors.accent,
                lineHeight: 0,
                verticalAlign: "-0.4em",
                marginLeft: "0.15em",
              }}
            >
              "
            </span>
          </p>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section style={section}>
        <div style={container}>
          <div style={{ ...labelStyle, textAlign: "center" }}>Harga</div>
          <h2 style={{ ...sectionTitleStyle, textAlign: "center" }}>
            Mulai Sekarang, Bayar Terjangkau
          </h2>
          <div
            style={{
              ...cardS,
              maxWidth: 520,
              margin: "0 auto",
              padding: "3rem",
              textAlign: "center",
              ...(!dark ? { boxShadow: "0 8px 40px rgba(0,0,0,0.08)" } : {}),
            }}
          >
            <p
              style={{
                fontSize: "0.9rem",
                color: mutedColor,
                marginBottom: "2rem",
                fontStyle: templateId === "elegant" ? "italic" : "normal",
              }}
            >
              {content.generated_content.unique_selling_point}
            </p>
            <div
              style={{
                fontFamily: hFont,
                fontSize: "clamp(2.5rem, 6vw, 4rem)",
                fontWeight: 900,
                lineHeight: 1,
                color: colors.accent,
              }}
            >
              <span
                style={{
                  fontSize: "1.2rem",
                  verticalAlign: "super",
                  fontWeight: 700,
                }}
              >
                Rp
              </span>

              {formatPrice(content.generated_content.price.amount)}
            </div>
            <p
              style={{
                fontSize: "0.9rem",
                color: mutedColor,
                marginTop: "0.5rem",
                marginBottom: "2rem",
              }}
            >
              {content.generated_content.price.unit}
            </p>
            <a
              href={`${content.generated_content.cta.link}`}
              style={{
                ...ctaS,
                display: "block",
                width: "100%",
                boxSizing: "border-box",
                textAlign: "center",
              }}
            >
              {content.generated_content.cta.button_text}
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        style={{
          padding: "3rem 2rem",
          textAlign: "center",
          borderTop: `1px solid ${cardBorder}`,
          fontSize: "0.85rem",
          color: mutedColor,
        }}
      >
        <p>
          © {new Date().getFullYear()}{" "}
          <strong style={{ color: colors.accent }}>
            {" "}
            {content.product_name}
          </strong>{" "}
          — Semua hak dilindungi.
        </p>
      </footer>
    </div>
  );
};
export default LandingPreview;
