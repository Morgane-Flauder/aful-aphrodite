export default function LoadingDots() {
  return (
    <div className="relative -z-10 flex flex-row gap-1">
      <div className="h-2 w-2 animate-bounce rounded-full bg-base-content [animation-delay:-0.3s]"></div>
      <div className="h-2 w-2 animate-bounce rounded-full bg-base-content [animation-delay:-0.15s]"></div>
      <div className="h-2 w-2 animate-bounce rounded-full bg-base-content"></div>
    </div>
  );
}
