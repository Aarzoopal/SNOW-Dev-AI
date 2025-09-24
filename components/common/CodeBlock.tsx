
import React, { useState, useEffect } from 'react';
import { ClipboardIcon, CheckIcon } from './Icons';

interface CodeBlockProps {
  code: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code }) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (isCopied) {
      const timer = setTimeout(() => setIsCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isCopied]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setIsCopied(true);
  };

  return (
    <div className="bg-bg-muted rounded-lg relative mt-4 animate-fade-in border border-border-color">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-2 rounded-md bg-bg-surface hover:bg-gray-200 text-text-secondary hover:text-text-primary transition-colors duration-200"
        aria-label="Copy code to clipboard"
      >
        {isCopied ? <CheckIcon className="w-5 h-5 text-green-500" /> : <ClipboardIcon className="w-5 h-5" />}
      </button>
      <pre className="p-4 overflow-x-auto text-sm text-text-primary">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;