import { lazy, Suspense, type JSX } from "react";
import { BuilderProvider } from "./context/BuilderContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Toaster,
  Toast,
  VStack,
  Spinner,
  Box,
  ChakraProvider,
} from "@chakra-ui/react";
import { toaster } from "./components/Toaster/Toaster";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";
import { system } from "./chakraTheme/theme";

// Lazy load the main component
const BundleBuilder = lazy(() => import("./pages/BundleBuilder"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false, // Disable retries globally
      refetchOnWindowFocus: false, // Don't refetch when window regains focus
      refetchOnReconnect: false, // Don't refetch when reconnecting
      refetchOnMount: false, // Don't refetch on component mount if data exists
      staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    },
  },
});

// Loading fallback component
const LoadingFallback = (): JSX.Element => (
  <Box
    minH="100vh"
    display="flex"
    alignItems="center"
    justifyContent="center"
    bg="bg.primary"
  >
    <VStack gap="20px">
      <Spinner size="xl" color="primary" borderWidth="4px" />
    </VStack>
  </Box>
);

function App(): JSX.Element {
  return (
    <ChakraProvider value={system}>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <BuilderProvider>
            <Suspense fallback={<LoadingFallback />}>
              <BundleBuilder />
            </Suspense>
            <Toaster toaster={toaster}>
              {(toast) => (
                <Toast.Root minW="300px">
                  <VStack align="start">
                    <Toast.Title w="full">{toast.title}</Toast.Title>
                    <Toast.Description>{toast.description}</Toast.Description>
                  </VStack>
                  <Toast.CloseTrigger />
                </Toast.Root>
              )}
            </Toaster>
          </BuilderProvider>
        </QueryClientProvider>
      </ErrorBoundary>
    </ChakraProvider>
  );
}

export default App;
