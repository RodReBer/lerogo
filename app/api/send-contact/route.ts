import { NextRequest, NextResponse } from 'next/server'
import formData from 'form-data'
import Mailgun from 'mailgun.js'

const mailgun = new Mailgun(formData)

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { firstName, lastName, email, phone, subject, message } = body

        // Validar campos requeridos
        if (!firstName || !lastName || !email || !phone || !subject || !message) {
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

        // Preparar el email
        const emailData = {
            from: `${firstName} ${lastName} <${process.env.MAILGUN_FROM_EMAIL}>`,
            to: process.env.MAILGUN_TO_EMAIL || '',
            subject: `[CONTACTO] ${subject}`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1a5f3d; border-bottom: 3px solid #1a5f3d; padding-bottom: 10px;">
            Nuevo mensaje de contacto
          </h2>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Nombre:</strong> ${firstName} ${lastName}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Teléfono:</strong> <a href="tel:${phone}">${phone}</a></p>
            <p><strong>Asunto:</strong> ${subject}</p>
          </div>
          
          <div style="margin: 20px 0;">
            <h3 style="color: #1a5f3d;">Mensaje:</h3>
            <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
            <p>Este mensaje fue enviado desde el formulario de contacto de lerogosrl.com</p>
          </div>
        </div>
      `,
            text: `
Nuevo mensaje de contacto

Nombre: ${firstName} ${lastName}
Email: ${email}
Teléfono: ${phone}
Asunto: ${subject}

Mensaje:
${message}

---
Este mensaje fue enviado desde el formulario de contacto de lerogosrl.com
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
