export const metadata = { title: "MSIDC - Data Entry Portal", description: "Multi-user data entry for MSIDC project management" };
export default function RootLayout({ children }) {
  return (<html lang="en"><head><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet"/></head><body style={{margin:0,padding:0}}>{children}</body></html>);
}
