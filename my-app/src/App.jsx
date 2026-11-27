import { Analytics } from "@vercel/analytics/react";

import Portfolio from "./pages/Portfolio";
import { ThemeProvider } from "./provider/ThemeContext";

export default function App() {
  return (
    <div>
    <ThemeProvider>
      <Portfolio/>
    </ThemeProvider>
    {/* Vercel Web Analytics — anonymous, cookie-free page views. Stats are
        private to the Vercel dashboard; nothing is rendered on the page. */}
    <Analytics />
    </div>
  )
}
