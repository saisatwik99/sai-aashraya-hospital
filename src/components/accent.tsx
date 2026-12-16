/** A line of text with one of its words picked out: in italics, and in the colour the class gives it. */
export function Accent({ text, word, className }: { text: string; word: string; className?: string }) {
  const at = text.lastIndexOf(word);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <em className={className}>{word}</em>
      {text.slice(at + word.length)}
    </>
  );
}
