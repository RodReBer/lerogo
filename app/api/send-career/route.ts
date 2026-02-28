import { NextRequest, NextResponse } from 'next/server'
import formData from 'form-data'
import Mailgun from 'mailgun.js'

const mailgun = new Mailgun(formData)

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { name, email, phone, role, message } = body

        // Validar campos requeridos
        if (!name || !email || !phone || !role || !message) {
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

        // Mapeo de roles
        const roleLabels: Record<string, string> = {
            arquitecto: 'Arquitecto',
            carpintero: 'Carpintero',
            'ayudante-carpintero': 'Ayudante de Carpintero',
            albanil: 'Albañil',
            oficial: 'Oficial',
            peon: 'Peón de Obra',
            administracion: 'Administración',
            otro: 'Otro',
        }

        const roleLabel = roleLabels[role] || role

        // Preparar el email
        const emailData = {
            from: `${name} <${process.env.MAILGUN_FROM_EMAIL}>`,
            to: process.env.MAILGUN_TO_EMAIL || '',
            subject: `[POSTULACIÓN] ${roleLabel} - ${name}`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1a5f3d; border-bottom: 3px solid #1a5f3d; padding-bottom: 10px;">
            Nueva postulación laboral
          </h2>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Nombre:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Teléfono:</strong> <a href="tel:${phone}">${phone}</a></p>
            <p><strong>Área de interés:</strong> <span style="color: #1a5f3d; font-weight: bold;">${roleLabel}</span></p>
          </div>
          
          <div style="margin: 20px 0;">
            <h3 style="color: #1a5f3d;">Sobre el candidato:</h3>
            <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
            <p>Esta postulación fue enviada desde el formulario "Trabaja con Nosotros" de lerogosrl.com</p>
          </div>
        </div>
      `,
            text: `
Nueva postulación laboral

Nombre: ${name}
Email: ${email}
Teléfono: ${phone}
Área de interés: ${roleLabel}

Sobre el candidato:
${message}

---
Esta postulación fue enviada desde el formulario "Trabaja con Nosotros" de lerogosrl.com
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
