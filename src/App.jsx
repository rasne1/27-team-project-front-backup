import { ToolkitProvider } from "./toolkit/ToolkitProvider.jsx";
import { RouterAppProvider } from "./router/RouterAppProvider.jsx";
import { GlobalInterceptorProvider } from "./interceptor/GlobalInterceptorProvider.jsx";

function App() {
  return (
    <ToolkitProvider>
      <GlobalInterceptorProvider>
        <RouterAppProvider />
      </GlobalInterceptorProvider>
    </ToolkitProvider>
  );
}

export default App;
