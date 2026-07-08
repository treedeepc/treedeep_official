'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <div className="text-6xl font-bold text-error/20">!</div>
        <h2 className="mt-4 text-xl font-bold text-foreground">出错了</h2>
        <p className="mt-2 text-muted">
          页面加载时发生错误，请稍后重试。
        </p>
        <button
          onClick={reset}
          className="mt-6 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
        >
          重新加载
        </button>
      </div>
    </div>
  );
}
