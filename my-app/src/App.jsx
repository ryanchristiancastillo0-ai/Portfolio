import Portfolio from "./pages/Portfolio";
import { ThemeProvider } from "./provider/ThemeContext";

export default function App() {
  return (
    <div>
    <ThemeProvider>
      <Portfolio/>
    </ThemeProvider>
    </div>
  )
}
