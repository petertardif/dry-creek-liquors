export function AnnouncementBar({ text }: { text: string }) {
  return (
    <div className="bg-ink px-4 py-2 text-center text-[12px] tracking-[0.3px] text-gold sm:text-[13px]">
      {text}
    </div>
  );
}
