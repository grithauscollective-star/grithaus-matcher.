export const metadata = { title: "Grithaus Instant Marketing", description: "Build your dream team in minutes." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Inter, system-ui, Arial", background: "#0b0c10", color: "#e6edf3", margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
