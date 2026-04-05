/** Auth layout — centers auth forms on a plain background. */

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg">
      {children}
    </div>
  );
}
