import { useState } from "react";
import { Copy, Check } from "lucide-react";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button 
      onClick={handleCopy} 
      className="p-1.5 hover:bg-gray-100 rounded text-gray-400 hover:text-primary transition-colors absolute top-2 right-2"
      title="Copy to clipboard"
    >
      {copied ? <Check size={16} className="text-primary" /> : <Copy size={16} />}
    </button>
  );
}
