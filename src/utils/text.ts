/**
 * Converte Markdown em texto simples e curto para os resumos dos cards.
 * Não renderiza HTML e remove blocos de código, imagens e marcadores.
 */
export function stripMarkdown(markdown: string | null | undefined, maxLength = 220): string {
  if (!markdown) return '';

  const withoutCode = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]*)`/g, '$1');

  const withoutImages = withoutCode.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1');
  const withoutLinks = withoutImages.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');
  const withoutHtml = withoutLinks.replace(/<[^>]+>/g, ' ');
  const withoutHeadings = withoutHtml.replace(/^#{1,6}\s+/gm, '');
  const withoutMarkers = withoutHeadings
    .replace(/^\s*[-+*]\s+/gm, ' ')
    .replace(/^\s*\d+\.\s+/gm, ' ')
    .replace(/[*_~>#]+/g, ' ');

  const normalized = withoutMarkers.replace(/\s+/g, ' ').trim();
  if (!normalized) return '';

  if (normalized.length <= maxLength) return normalized;
  return `${normalized.slice(0, maxLength).trimEnd()}…`;
}
