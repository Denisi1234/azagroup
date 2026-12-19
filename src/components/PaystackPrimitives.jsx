import React from 'react';
import { motion } from 'motion/react';
import { Check, ChevronRight } from 'lucide-react';

export const PAYSTACK_EASE = [0.19, 1, 0.22, 1];

export function Reveal({ children, delay = 0, y = 24, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: PAYSTACK_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function PrimaryButton({
  children,
  href,
  size = 'lg',
  type = 'button',
  disabled = false,
  onClick,
  className = ''
}) {
  const sizeClass = size === 'sm' ? 'c-button--sm' : 'c-button--lg';

  if (href) {
    const isExternal = href.startsWith('http');
    return (
      <motion.a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className={`c-button c-button--primary ${sizeClass} ${className}`}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.985 }}
        transition={{ duration: 0.18 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`c-button c-button--primary ${sizeClass} ${className}`}
      whileHover={disabled ? undefined : { y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.18 }}
    >
      {children}
    </motion.button>
  );
}

export function CircleArrowLink({ href, children, external = false, onClick, className = '' }) {
  const content = (
    <>
      <span className="c-circle-arrow" aria-hidden="true">
        <ChevronRight size={13} strokeWidth={2.6} />
      </span>
      <span className="c-button__underline-text">{children}</span>
    </>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`c-button--link ${className}`}>
        {content}
      </button>
    );
  }

  const isExt = external || (href && href.startsWith('http'));
  return (
    <a
      href={href}
      target={isExt ? '_blank' : undefined}
      rel={isExt ? 'noopener noreferrer' : undefined}
      className={`c-button--link ${className}`}
    >
      {content}
    </a>
  );
}

export function CheckItem({ text, delay = 0 }) {
  return (
    <motion.li
      className="u-list__item"
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay, ease: PAYSTACK_EASE }}
    >
      <span className="u-list__check-pill" aria-hidden="true">
        <Check size={15} strokeWidth={2.75} />
      </span>
      <span>{text}</span>
    </motion.li>
  );
}
