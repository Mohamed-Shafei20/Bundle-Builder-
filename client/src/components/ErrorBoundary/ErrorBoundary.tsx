import { Component, type ReactNode, type ErrorInfo } from "react";
import { Box, VStack, Heading, Text, Button } from "@chakra-ui/react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReset = (): void => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
    window.location.href = "/";
  };

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <Box
          minH="100vh"
          display="flex"
          alignItems="center"
          justifyContent="center"
          bg="bg.primary"
          p="20px"
        >
          <VStack
            maxW="600px"
            bg="white"
            p="40px"
            borderRadius="10px"
            gap="20px"
            textAlign="center"
          >
            <Heading fontSize="32px" fontWeight="700" color="text.primary">
              Oops! Something went wrong
            </Heading>
            <Text fontSize="16px" color="text.muted">
              We encountered an unexpected error. Don't worry, your cart data is
              safe. Please try refreshing the page.
            </Text>
            {import.meta.env.DEV && this.state.error && (
              <Box
                w="full"
                bg="red.50"
                p="15px"
                borderRadius="8px"
                textAlign="left"
              >
                <Text
                  fontSize="14px"
                  fontWeight="600"
                  color="red.700"
                  mb="10px"
                >
                  Error Details:
                </Text>
                <Text
                  fontSize="12px"
                  color="red.600"
                  fontFamily="monospace"
                  whiteSpace="pre-wrap"
                >
                  {this.state.error.toString()}
                </Text>
              </Box>
            )}
            <Button
              onClick={this.handleReset}
              bg="primary"
              color="white"
              px="40px"
              py="20px"
              fontSize="16px"
              fontWeight="600"
              borderRadius="8px"
              _hover={{
                opacity: 0.9,
              }}
            >
              Go to Home Page
            </Button>
          </VStack>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
