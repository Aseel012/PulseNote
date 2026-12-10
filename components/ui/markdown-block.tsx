import { tokenizeMarkdown } from "@/lib/markdown";

const TONE = {
  head: "font-medium text-ink",
  sub: "font-medium text-ink/85",
  mark: "text-accent",
  text: "text-body",
  mono: "text-body",
} as const;

export function MarkdownBlock({ source, className = "" }: { source: string; className?: string }) {
  const lines = tokenizeMarkdown(source);

  return (
    <pre className={`font-mono text-[12.5px] leading-[1.75] ${className}`}>
      <code>
        {lines.map((tokens, index) => (
          <span key={index} className="block min-h-[1.75em] whitespace-pre-wrap break-words">
            {tokens.map((token, tokenIndex) => (
              <span key={tokenIndex} className={TONE[token.tone]}>
                {token.text}
              </span>
            ))}
          </span>
        ))}
      </code>
    </pre>
  );
}
