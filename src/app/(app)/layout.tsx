import Dock from "@/components/Dock";

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', paddingBottom: '120px' }}>
      <main style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '40px 24px', flexGrow: 1 }}>
        {children}
      </main>
      <Dock />
    </div>
  );
}
