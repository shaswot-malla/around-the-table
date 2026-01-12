interface QRPlaceholderProps {
  referenceId: string;
}

export const QRPlaceholder = ({ referenceId }: QRPlaceholderProps) => {
  return (
    <div className="w-40 h-40 bg-foreground p-3 mx-auto">
      <div className="w-full h-full bg-background flex items-center justify-center relative">
        <div className="absolute inset-2 grid grid-cols-8 grid-rows-8 gap-0.5">
          {Array.from({ length: 64 }, (_, i) => (
            <div
              key={i}
              className={`${
                Math.random() > 0.5 ? 'bg-foreground' : 'bg-background'
              }`}
            />
          ))}
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-background px-1 py-0.5">
            <span className="text-foreground text-[8px] font-mono">{referenceId}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
