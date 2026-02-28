import { NextRequest, NextResponse } from 'next/server'
import formData from 'form-data'
import Mailgun from 'mailgun.js'

const mailgun = new Mailgun(formData)

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { name, email, phone, projectType, message } = body

        // Validar campos requeridos
        if (!name || !email || !phone || !projectType || !message) {
            return NextResponse.json(
                { error: 'Todos los campos son requeridos' },
                { status: 400 }
            )
        }

        // Configurar Mailgun
        const mg = mailgun.client({
            username: 'api',
            key: process.env.MAILGUN_API_KEY || '',
        })

        // Mapeo de tipos de proyecto
        const projectTypeLabels: Record<string, string> = {
            carpinteria: 'Carpintería',
            construccion: 'Construcción',
            muebles: 'Muebles a Medida',
            placares: 'Placares',
            cortes: 'Cortes a Medida',
            laminado: 'Laminado con ABS',
            'steel-framing': 'Steel Framing',
            'wood-framing': 'Wood Framing',
            locales: 'Locales Comerciales',
            otro: 'Otro',
        }

        const projectLabel = projectTypeLabels[projectType] || projectType

        // Preparar el email
        const emailData = {
            from: `${name} <${process.env.MAILGUN_FROM_EMAIL}>`,
            to: process.env.MAILGUN_TO_EMAIL || '',
            subject: `[PRESUPUESTO] ${projectLabel}`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1a5f3d; border-bottom: 3px solid #1a5f3d; padding-bottom: 10px;">
            Nueva solicitud de presupuesto
          </h2>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Nombre:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Teléfono:</strong> <a href="tel:${phone}">${phone}</a></p>
            <p><strong>Tipo de proyecto:</strong> <span style="color: #1a5f3d; font-weight: bold;">${projectLabel}</span></p>
          </div>
          
          <div style="margin: 20px 0;">
            <h3 style="color: #1a5f3d;">Detalles del proyecto:</h3>
            <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
            <p>Esta solicitud fue enviada desde el formulario de presupuesto de lerogosrl.com</p>
          </div>
        </div>
      `,
            text: `
Nueva solicitud de presupuesto

Nombre: ${name}
Email: ${email}
Teléfono: ${phone}
Tipo de proyecto: ${projectLabel}

Detalles del proyecto:
${message}

---
Esta solicitud fue enviada desde el formulario de presupuesto de lerogosrl.com
      `,
        }

        // Enviar email
        await mg.messages.create(process.env.MAILGUN_DOMAIN || '', emailData)

        return NextResponse.json(
            { message: 'Email enviado exitosamente' },
            { status: 200 }
        )
    } catch (error) {
        console.error('Error enviando email:', error)
        return NextResponse.json(
            { error: 'Error al enviar el email' },
            { status: 500 }
        )
    }
}
