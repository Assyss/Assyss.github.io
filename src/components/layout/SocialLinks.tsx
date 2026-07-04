import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiMail } from 'react-icons/hi';
import { cn } from '@/utils/cn';

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedin,
  mail: HiMail,
};

interface SocialLinksProps {
  className?: string;
  iconSize?: number;
  variant?: 'default' | 'minimal';
}

export function SocialLinks({
  className,
  iconSize = 20,
  variant = 'default',
}: SocialLinksProps) {
  const links = [
    {
      name: 'GitHub',
      url: 'https://github.com/Assyss',
      icon: 'github' as const,
      ariaLabel: 'Visitar perfil no GitHub',
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/bruno-assis-pereira',
      icon: 'linkedin' as const,
      ariaLabel: 'Visitar perfil no LinkedIn',
    },
    {
      name: 'Email',
      url: 'mailto:bruno.assis@example.com',
      icon: 'mail' as const,
      ariaLabel: 'Enviar e-mail',
    },
  ];

  return (
    <div className={cn('flex items-center gap-3', className)} role="list">
      {links.map((link) => {
        const Icon = iconMap[link.icon];
        return (
          <a
            key={link.name}
            href={link.url}
            target={link.icon !== 'mail' ? '_blank' : undefined}
            rel={link.icon !== 'mail' ? 'noopener noreferrer' : undefined}
            aria-label={link.ariaLabel}
            role="listitem"
            className={cn(
              'focus-ring flex items-center justify-center rounded-xl transition-all duration-300',
              variant === 'default' &&
                'h-10 w-10 border border-border bg-card text-gray hover:border-primary-blue/50 hover:bg-primary-blue/10 hover:text-primary-blue',
              variant === 'minimal' &&
                'h-9 w-9 text-secondary-gray hover:text-primary-blue',
            )}
          >
            <Icon size={iconSize} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
