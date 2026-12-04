import { Fragment, useEffect, useRef, useState } from 'react';
//components
import Icon from '@/js/components/Icon';

const CONFIRMATION_DURATION = 2500,
  FAILURE_DURATION = 6000;

// phones have no keyboard shortcut, they copy a selection from the long-press menu
const getCopyHint = () =>
  window.matchMedia('(pointer: coarse)').matches
    ? 'tap and hold to copy'
    : `press ${/Mac/.test(navigator.userAgent) ? '⌘C' : 'Ctrl+C'}`;

// a long address wraps before its "@" or a "." instead of in the middle of a word
const renderBreakableEmail = (email) =>
  email.split(/(?=[@.])/).map((part, index) => (
    <Fragment key={part}>
      {index > 0 && <wbr />}
      {part}
    </Fragment>
  ));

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
    timeoutRef = useRef(null),
    addressRef = useRef(null);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const handleCopy = async () => {
    const isCopied = await copyText(email);
    setStatus(isCopied ? 'copied' : 'failed');
    if (!isCopied) {
      // select the address, so a keyboard shortcut copies it
      window.getSelection()?.selectAllChildren(addressRef.current);
    }
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(
      () => setStatus('idle'),
      isCopied ? CONFIRMATION_DURATION : FAILURE_DURATION
    );
  };

  return (
    <div className="copy-email">
      <span className="copy-email-address" ref={addressRef}>
        {renderBreakableEmail(email)}
      </span>
      <button
        type="button"
        className={`copy-email-button ${status !== 'idle' ? status : ''}`}
        onClick={handleCopy}
      >
        <Icon name={status === 'copied' ? 'check' : 'copy'} />
        {status === 'copied'
          ? 'Copied'
          : status === 'failed'
            ? `Selected, ${getCopyHint()}`
            : 'Copy'}
      </button>
      <span className="visually-hidden" role="status" aria-live="polite">
        {status === 'copied' && 'Email address copied'}
        {status === 'failed' && `Could not copy. The address is selected, ${getCopyHint()}`}
      </span>
    </div>
  );
};

export default CopyEmail;
