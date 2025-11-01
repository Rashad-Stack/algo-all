import { HelmetProvider } from "react-helmet-async";
import { Provider } from "react-redux";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { PersistGate } from "redux-persist/integration/react";
import { Toaster } from "./components/ui/sonner";
import routes from "./routes";
import { persistor, store } from "./store";

const router = createBrowserRouter(routes);

function App() {
  return (
    <HelmetProvider>
      <Provider store={store}>
        <PersistGate loading={<div>Loading...</div>} persistor={persistor}>
          <RouterProvider router={router} />
          <Toaster position="top-center" richColors duration={500} />
        </PersistGate>
      </Provider>
    </HelmetProvider>
  );
}

export default App;
