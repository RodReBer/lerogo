type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void

// Registra en Google Analytics 4 cada formulario enviado con éxito (contacto, presupuesto, CV).
function trackFormLead(scriptName: string) {
    if (typeof window === "undefined") return
    const gtag = (window as unknown as { gtag?: Gtag }).gtag
    gtag?.("event", "generate_lead", { form_name: scriptName.replace(/\.php$/, "") })
}

const formsApiBase = process.env.NEXT_PUBLIC_FORMS_API_BASE?.replace(/\/+$/, "") || "/api"

function getFormEndpoint(scriptName: string) {
    return `${formsApiBase}/${scriptName}`
}

async function readServerMessage(response: Response) {
    const contentType = response.headers.get("content-type") || ""

    try {
        if (contentType.includes("application/json")) {
            const body = await response.json()
            return body.error || body.message
        }

        const text = await response.text()
        return text.trim() || undefined
    } catch {
        return undefined
    }
}

function getLocalPhpMessage() {
    return (
        "En desarrollo Next no ejecuta los PHP de public/api. " +
        "Probalo en Hostinger o configura NEXT_PUBLIC_FORMS_API_BASE para apuntar a un servidor PHP."
    )
}

async function getFormErrorMessage(response: Response) {
    const serverMessage = await readServerMessage(response)
    const isLocalPhpPost =
        response.status === 405 &&
        typeof window !== "undefined" &&
        ["localhost", "127.0.0.1"].includes(window.location.hostname) &&
        !process.env.NEXT_PUBLIC_FORMS_API_BASE

    if (isLocalPhpPost) {
        return getLocalPhpMessage()
    }

    return serverMessage || "No se pudo enviar el formulario. Intenta nuevamente."
}

export async function submitJsonForm(scriptName: string, data: unknown) {
    const response = await fetch(getFormEndpoint(scriptName), {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    })

    if (!response.ok) {
        throw new Error(await getFormErrorMessage(response))
    }

    trackFormLead(scriptName)
}
