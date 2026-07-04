import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Mail, MapPin, Send } from 'lucide-react';
import { Container, SectionTitle } from '@/components/ui/SectionTitle';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useEmailForm } from '@/hooks/useEmailForm';
import { cn } from '@/utils/cn';

export function Contact() {
  const {
    formData,
    errors,
    isLoading,
    isSuccess,
    submitError,
    handleChange,
    handleSubmit,
  } = useEmailForm();

  return (
    <section id="contact" className="section-padding" aria-label="Contato">
      <Container>
        <SectionTitle
          subtitle="Contato"
          title="Vamos Conversar"
          description="Interessado em colaborar? Envie uma mensagem e retornarei o mais breve possível."
        />

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card hover={false} className="h-full">
              <h3 className="mb-6 font-display text-xl font-semibold text-white">
                Informações de Contato
              </h3>

              <ul className="space-y-5" role="list">
                <li className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-blue/10 text-primary-blue">
                    <Mail size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">E-mail</p>
                    <a
                      href="mailto:bruno.assis@example.com"
                      className="focus-ring text-sm text-secondary-gray transition-colors hover:text-primary-blue"
                    >
                      bruno.assis@example.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-success-green/10 text-success-green">
                    <MapPin size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Localização</p>
                    <p className="text-sm text-secondary-gray">São Paulo, Brasil</p>
                    <p className="text-sm text-secondary-gray">Disponível Remote</p>
                  </div>
                </li>
              </ul>

              <div className="mt-8 rounded-xl border border-border/50 bg-background/50 p-4">
                <p className="text-sm text-secondary-gray">
                  Tempo de resposta estimado:{' '}
                  <span className="font-medium text-white">24-48 horas</span>
                </p>
              </div>
            </Card>
          </motion.div>

          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card hover={false} padding="lg">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <CheckCircle
                      size={48}
                      className="mb-4 text-success-green"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-xl font-semibold text-white">
                      Mensagem enviada!
                    </h3>
                    <p className="mt-2 text-sm text-secondary-gray">
                      Obrigado pelo contato. Retornarei em breve.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    aria-label="Formulário de contato"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray">
                          Nome *
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          className={cn(
                            'focus-ring w-full rounded-xl border bg-background/50 px-4 py-3 text-sm text-white placeholder-secondary-gray/50 transition-colors',
                            errors.name ? 'border-red-500' : 'border-border hover:border-primary-blue/30',
                          )}
                          placeholder="Seu nome"
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? 'name-error' : undefined}
                        />
                        {errors.name && (
                          <p id="name-error" className="mt-1.5 text-xs text-red-400" role="alert">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray">
                          E-mail *
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          className={cn(
                            'focus-ring w-full rounded-xl border bg-background/50 px-4 py-3 text-sm text-white placeholder-secondary-gray/50 transition-colors',
                            errors.email ? 'border-red-500' : 'border-border hover:border-primary-blue/30',
                          )}
                          placeholder="seu@email.com"
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                        />
                        {errors.email && (
                          <p id="email-error" className="mt-1.5 text-xs text-red-400" role="alert">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-5">
                      <label htmlFor="subject" className="mb-2 block text-sm font-medium text-gray">
                        Assunto *
                      </label>
                      <input
                        id="subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        className={cn(
                          'focus-ring w-full rounded-xl border bg-background/50 px-4 py-3 text-sm text-white placeholder-secondary-gray/50 transition-colors',
                          errors.subject ? 'border-red-500' : 'border-border hover:border-primary-blue/30',
                        )}
                        placeholder="Assunto da mensagem"
                        aria-invalid={!!errors.subject}
                        aria-describedby={errors.subject ? 'subject-error' : undefined}
                      />
                      {errors.subject && (
                        <p id="subject-error" className="mt-1.5 text-xs text-red-400" role="alert">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div className="mt-5">
                      <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray">
                        Mensagem *
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        value={formData.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        className={cn(
                          'focus-ring w-full resize-none rounded-xl border bg-background/50 px-4 py-3 text-sm text-white placeholder-secondary-gray/50 transition-colors',
                          errors.message ? 'border-red-500' : 'border-border hover:border-primary-blue/30',
                        )}
                        placeholder="Escreva sua mensagem..."
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                      />
                      {errors.message && (
                        <p id="message-error" className="mt-1.5 text-xs text-red-400" role="alert">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {submitError && (
                      <p className="mt-4 text-sm text-red-400" role="alert">
                        {submitError}
                      </p>
                    )}

                    <div className="mt-6">
                      <Button
                        type="submit"
                        size="lg"
                        isLoading={isLoading}
                        leftIcon={!isLoading ? <Send size={18} /> : undefined}
                        className="w-full sm:w-auto"
                      >
                        {isLoading ? 'Enviando...' : 'Enviar Mensagem'}
                      </Button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
