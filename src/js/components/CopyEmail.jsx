import { useEffect, useRef, useState } from 'react';
//components
import Icon from '@/js/components/Icon';

const CONFIRMATION_DURATION = 2500;

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // clipboard api is unavailable (http or an old browser): fall back to a hidden textarea
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const isCopied = document.execCommand('copy');
    textarea.remove();
    return isCopied;
  }
};

const CopyEmail = ({ email }) => {
  const [status, setStatus] = useState('idle'),
    timeoutRef = useRef(null);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const handleCopy = async () => {
    const isCopied = await copyText(email);
    setStatus(isCopied ? 'copied' : 'failed');
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setStatus('idle'), CONFIRMATION_DURATION);
  };

  return (
    <div className="copy-email">
      <span className="copy-email-address">{email}</span>
      <button
        type="button"
        className={`copy-email-button ${status === 'copied' ? 'copied' : ''}`}
        onClick={handleCopy}
      >
        <Icon name={status === 'copied' ? 'check' : 'copy'} />
        {status === 'copied' ? 'Copied' : 'Copy'}
      </button>
      <span className="visually-hidden" role="status" aria-live="polite">
        {status === 'copied' && 'Email address copied'}
        {status === 'failed' && 'Copy failed, select the address to copy it'}
      </span>
    </div>
  );
};

export default CopyEmail;
