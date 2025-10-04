import React from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const [copiedCode, setCopiedCode] = React.useState<string | null>(null);

  const copyToClipboard = async (code: string, id: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(id);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const parseMarkdown = (text: string) => {
    const lines = text.split('\n');
    const elements: React.ReactNode[] = [];
    let currentCodeBlock = '';
    let currentCodeLanguage = '';
    let inCodeBlock = false;
    let codeBlockId = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Handle code blocks
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          // End of code block
          const codeContent = currentCodeBlock.trim();
          const language = currentCodeLanguage || 'text';
          const id = `code-${codeBlockId++}`;
          
          elements.push(
            <div key={id} className="relative group my-4">
              <div className="bg-slate-900 rounded-lg overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
                  <span className="text-xs font-medium text-slate-300 uppercase tracking-wide">
                    {language}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 text-slate-400 hover:text-slate-200"
                    onClick={() => copyToClipboard(codeContent, id)}
                  >
                    {copiedCode === id ? (
                      <Check className="w-3 h-3" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </Button>
                </div>
                <pre className="p-4 overflow-x-auto">
                  <code className={`language-${language} text-sm text-slate-100`}>
                    {codeContent}
                  </code>
                </pre>
              </div>
            </div>
          );
          
          currentCodeBlock = '';
          currentCodeLanguage = '';
          inCodeBlock = false;
        } else {
          // Start of code block
          currentCodeLanguage = line.slice(3).trim();
          inCodeBlock = true;
        }
        continue;
      }

      if (inCodeBlock) {
        currentCodeBlock += line + '\n';
        continue;
      }

      // Handle headers
      if (line.startsWith('#')) {
        const level = line.match(/^#+/)?.[0].length || 1;
        const text = line.replace(/^#+\s*/, '');
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        
        if (level === 1) {
          elements.push(
            <h1 key={i} id={id} className="text-3xl font-bold gradient-text mt-8 mb-4 first:mt-0 scroll-mt-20">
              <a href={`#${id}`} className="hover:opacity-80 transition-opacity">
                {text}
              </a>
            </h1>
          );
        } else if (level === 2) {
          elements.push(
            <h2 key={i} id={id} className="text-2xl font-semibold text-foreground mt-6 mb-3 scroll-mt-20">
              <a href={`#${id}`} className="hover:opacity-80 transition-opacity">
                {text}
              </a>
            </h2>
          );
        } else if (level === 3) {
          elements.push(
            <h3 key={i} id={id} className="text-xl font-medium text-foreground mt-4 mb-2 scroll-mt-20">
              <a href={`#${id}`} className="hover:opacity-80 transition-opacity">
                {text}
              </a>
            </h3>
          );
        } else {
          elements.push(
            <h4 key={i} id={id} className="text-lg font-medium text-foreground mt-3 mb-2 scroll-mt-20">
              <a href={`#${id}`} className="hover:opacity-80 transition-opacity">
                {text}
              </a>
            </h4>
          );
        }
        continue;
      }

      // Handle lists
      if (line.startsWith('- ') || line.startsWith('* ')) {
        const listItems: string[] = [line.slice(2)];
        let j = i + 1;
        
        // Collect consecutive list items
        while (j < lines.length && (lines[j].startsWith('- ') || lines[j].startsWith('* '))) {
          listItems.push(lines[j].slice(2));
          j++;
        }
        
        elements.push(
          <ul key={i} className="list-disc list-inside space-y-1 my-4 text-muted-foreground">
            {listItems.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {parseInlineMarkdown(item)}
              </li>
            ))}
          </ul>
        );
        
        i = j - 1; // Skip processed lines
        continue;
      }

      // Handle numbered lists
      if (/^\d+\.\s/.test(line)) {
        const listItems: string[] = [line.replace(/^\d+\.\s/, '')];
        let j = i + 1;
        
        // Collect consecutive numbered items
        while (j < lines.length && /^\d+\.\s/.test(lines[j])) {
          listItems.push(lines[j].replace(/^\d+\.\s/, ''));
          j++;
        }
        
        elements.push(
          <ol key={i} className="list-decimal list-inside space-y-1 my-4 text-muted-foreground">
            {listItems.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {parseInlineMarkdown(item)}
              </li>
            ))}
          </ol>
        );
        
        i = j - 1; // Skip processed lines
        continue;
      }

      // Handle horizontal rules
      if (line.trim() === '---' || line.trim() === '***') {
        elements.push(<Separator key={i} className="my-6" />);
        continue;
      }

      // Handle empty lines
      if (line.trim() === '') {
        elements.push(<br key={i} />);
        continue;
      }

      // Handle regular paragraphs
      if (line.trim()) {
        elements.push(
          <p key={i} className="text-muted-foreground leading-relaxed my-3">
            {parseInlineMarkdown(line)}
          </p>
        );
      }
    }

    return elements;
  };

  const parseInlineMarkdown = (text: string): React.ReactNode => {
    const parts: React.ReactNode[] = [];
    let currentIndex = 0;

    // Handle inline code
    text.replace(/`([^`]+)`/g, (match, code, offset) => {
      if (offset > currentIndex) {
        parts.push(text.slice(currentIndex, offset));
      }
      parts.push(
        <code key={offset} className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
          {code}
        </code>
      );
      currentIndex = offset + match.length;
      return match;
    });

    // Handle bold text
    text.replace(/\*\*([^*]+)\*\*/g, (match, bold, offset) => {
      if (offset > currentIndex) {
        parts.push(text.slice(currentIndex, offset));
      }
      parts.push(<strong key={offset} className="font-semibold text-foreground">{bold}</strong>);
      currentIndex = offset + match.length;
      return match;
    });

    // Handle italic text
    text.replace(/\*([^*]+)\*/g, (match, italic, offset) => {
      if (offset > currentIndex) {
        parts.push(text.slice(currentIndex, offset));
      }
      parts.push(<em key={offset} className="italic">{italic}</em>);
      currentIndex = offset + match.length;
      return match;
    });

    // Handle links
    text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, linkText, url, offset) => {
      if (offset > currentIndex) {
        parts.push(text.slice(currentIndex, offset));
      }
      parts.push(
        <a 
          key={offset} 
          href={url} 
          className="text-primary hover:underline font-medium"
          target={url.startsWith('http') ? '_blank' : undefined}
          rel={url.startsWith('http') ? 'noopener noreferrer' : undefined}
        >
          {linkText}
        </a>
      );
      currentIndex = offset + match.length;
      return match;
    });

    // Add remaining text
    if (currentIndex < text.length) {
      parts.push(text.slice(currentIndex));
    }

    return parts.length > 1 ? parts : text;
  };

  return (
    <div className="prose prose-slate max-w-none dark:prose-invert">
      {parseMarkdown(content)}
    </div>
  );
}
