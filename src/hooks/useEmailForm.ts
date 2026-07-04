import { useCallback, useState } from 'react';
import emailjs from '@emailjs/browser';
import type { ContactFormData, ContactFormErrors } from '@/types';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '';

const initialFormData: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.name.trim()) {
    errors.name = 'Nome é obrigatório';
  } else if (data.name.trim().length < 2) {
    errors.name = 'Nome deve ter pelo menos 2 caracteres';
  }

  if (!data.email.trim()) {
    errors.email = 'E-mail é obrigatório';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'E-mail inválido';
  }

  if (!data.subject.trim()) {
    errors.subject = 'Assunto é obrigatório';
  }

  if (!data.message.trim()) {
    errors.message = 'Mensagem é obrigatória';
  } else if (data.message.trim().length < 10) {
    errors.message = 'Mensagem deve ter pelo menos 10 caracteres';
  }

  return errors;
}

export function useEmailForm() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleChange = useCallback(
    (field: keyof ContactFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
      setSubmitError(null);
    },
    [],
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      const validationErrors = validateForm(formData);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }

      if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
        setSubmitError(
          'Configure as variáveis VITE_EMAILJS_* no arquivo .env para habilitar o envio.',
        );
        return;
      }

      setIsLoading(true);
      setSubmitError(null);

      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: formData.name,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message,
          },
          EMAILJS_PUBLIC_KEY,
        );

        setIsSuccess(true);
        setFormData(initialFormData);
        setTimeout(() => setIsSuccess(false), 5000);
      } catch {
        setSubmitError('Erro ao enviar mensagem. Tente novamente mais tarde.');
      } finally {
        setIsLoading(false);
      }
    },
    [formData],
  );

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setErrors({});
    setSubmitError(null);
    setIsSuccess(false);
  }, []);

  return {
    formData,
    errors,
    isLoading,
    isSuccess,
    submitError,
    handleChange,
    handleSubmit,
    resetForm,
  };
}
