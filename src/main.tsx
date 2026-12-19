import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// App sets up the one QueryClientProvider; a second one here was never used.
createRoot(document.getElementById("root")!).render(<App />);
