// Simple email service wrapper
// Replace with your preferred email provider (Resend, SendGrid, etc.)

interface EmailOptions {
  to: string | string[];
  subject: string;
  template: string;
  data: Record<string, any>;
}

export async function sendEmail(options: EmailOptions): Promise<boolean> {
  try {
    // For development, just log the email
    if (process.env.NODE_ENV === 'development') {
      console.log('📧 Email would be sent:', {
        to: options.to,
        subject: options.subject,
        data: options.data
      });
      return true;
    }
    
    // Production: Implement your email service here
    // Example with Resend:
    /*
    import { Resend } from 'resend';
    
    const resend = new Resend(process.env.RESEND_API_KEY);
    
    const { data, error } = await resend.emails.send({
      from: 'MacShap <orders@macshap.co.za>',
      to: options.to,
      subject: options.subject,
      react: EmailTemplate(options.data)
    });
    
    if (error) {
      throw error;
    }
    */
    
    return true;
    
  } catch (error) {
    console.error('Email service error:', error);
    return false;
  }
}