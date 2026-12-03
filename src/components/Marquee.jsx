export default function Marquee() {
  const text =
    "THINK IT. WRITE IT. CROSS IT OUT. REPEAT. ✳ GOOD IDEAS TAKE BAD FIRST DRAFTS. ✳ ";

  return (
    <div className="overflow-hidden bg-accent text-white border-b-2 border-ink py-2">
      <div className="marquee-track font-mono text-sm font-bold whitespace-nowrap">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0"
            aria-hidden={group === 1}
          >
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i} className="pr-8">
                {text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}