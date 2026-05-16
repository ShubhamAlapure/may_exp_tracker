import Dock from "@/components/Dock";

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', paddingBottom: 'clamp(80px, 15vw, 120px)' }}>
      <main style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', padding: 'clamp(24px, 5vw, 40px) var(--container-padding)', flexGrow: 1 }}>
        {children}
      </main>
      <Dock />
    </div>
  );
}
