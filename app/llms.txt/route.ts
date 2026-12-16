import { serviceContentBySlug } from "@/data/service-content"
import { services } from "@/data/services"
import { BUSINESS, SERVICE_SEO, absoluteUrl } from "@/lib/seo"

export const dynamic = "force-static"

// llms.txt: resumen en texto plano para asistentes de IA (ChatGPT, Perplexity, Claude, Gemini).
// Se genera desde los mismos datos del sitio, así no queda desactualizado.
export function GET() {
  const lines = [
    `# ${BUSINESS.name}`,
    "",
    `> ${BUSINESS.description}`,
    "",
    "## Datos de contacto",
    "",
    `- Dirección: ${BUSINESS.address.streetAddress}, ${BUSINESS.address.addressLocality}, Uruguay`,
    `- Teléfono y WhatsApp: ${BUSINESS.telephone} (${BUSINESS.whatsapp})`,
    `- Email: ${BUSINESS.email}`,
    `- Instagram: ${BUSINESS.instagram}`,
    `- En actividad desde: ${BUSINESS.foundingDate}`,
    "- Zona de trabajo: Montevideo y alrededores (Uruguay)",
    "",
    "## Servicios",
    "",
    ...services.map(service => {
      const seo = SERVICE_SEO[service.slug]
      return `- [${seo?.title ?? service.title}](${absoluteUrl(`/servicios/${service.slug}`)}): ${seo?.description ?? service.description}`
    }),
    "",
    "## Preguntas frecuentes",
    "",
    ...services.flatMap(service =>
      (serviceContentBySlug[service.slug]?.faq ?? []).map(
        item => `- **${service.title}: ${item.question}** ${item.answer}`,
      ),
    ),
    "",
    "## Páginas",
    "",
    `- [Inicio](${absoluteUrl("/")})`,
    `- [Servicios](${absoluteUrl("/servicios")})`,
    `- [Proyectos realizados](${absoluteUrl("/proyectos")})`,
    `- [Nosotros](${absoluteUrl("/nosotros")})`,
    `- [Contacto y presupuestos](${absoluteUrl("/contacto")})`,
    "",
  ]

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
