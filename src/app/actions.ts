'use server';

import { z } from 'zod';

const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  message: z
    .string()
    .min(10, { message: 'Message must be at least 10 characters.' }),
});

export type ContactFormState = {
  message: string;
  status: 'success' | 'error';
} | null;

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
) {
  try {
    const validatedFields = contactFormSchema.safeParse({
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    });

    if (!validatedFields.success) {
      return {
        message:
          validatedFields.error.errors.map((e) => e.message).join(', ') ||
          'An unknown error occurred.',
        status: 'error' as const,
      };
    }

    console.log('Form data submitted:', validatedFields.data);

    // Here you would typically send an email or save to a database
    // For this example, we'll just simulate a success response.

    return {
      message: 'Thank you! Your message has been sent.',
      status: 'success' as const,
    };
  } catch (error) {
    console.error('Error submitting form:', error);
    return {
      message: 'Something went wrong. Please try again later.',
      status: 'error' as const,
    };
  }
}
