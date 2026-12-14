import { RouterProvider } from "react-router-dom";
import { Toaster } from "sonner";
import { useTheme } from "./contexts/ThemeProvider";
import { router } from "./router";

function App() {
  const { theme } = useTheme();

  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="top-right" theme={theme} />
    </>
  );
}

export default App;
