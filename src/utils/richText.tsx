import React from 'react';

/** Bold may hold an italic word, so it is matched first and its inside is parsed again. */
const SPAN = /(\*\*(?:[^*]|\*[^*]+\*)+\*\*|\*[^*]+\*|`[^`]+`)/g;

/** Turns the atlas's **bold**, *italic* and `figure` marks into React nodes, without raw HTML. */
export function richText(text: string): React.ReactNode {
  return text.split(SPAN).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[#f7f2e8]">
          {richText(part.slice(2, -2))}
        </strong>
      );
    }
    if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) {
      return <em key={i}>{richText(part.slice(1, -1))}</em>;
    }
    if (part.length > 2 && part.startsWith('`') && part.endsWith('`')) {
      return (
        <span key={i} className="font-mono-tabular text-[#e8b959]">
          {part.slice(1, -1)}
        </span>
      );
    }
    return part;
  });
}
