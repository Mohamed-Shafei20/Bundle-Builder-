import {
  Box,
  Container,
  Grid,
  HStack,
  Text,
  Spinner,
  VStack,
} from "@chakra-ui/react";
import type { JSX } from "react";
import AccordionStep from "../../components/AccordionStep/AccordionStep";
import Summary from "../../components/Summary/Summary";
import { useProductsData } from "../../hooks/useProductsData";

const BundleBuilder = (): JSX.Element => {
  const { isLoading, data: productsData } = useProductsData();

  return (
    <Container
      maxW={{ base: "full", md: "95%" }}
      m="auto"
      px={{ base: 0, md: 10, xl: 32 }}
      py={{ base: 0, md: 5, xl: 10 }}
    >
      <HStack
        p="16px 8px"
        display={{ base: "flex", md: "none" }}
        justifyContent="center"
      >
        <Text fontSize="32px" fontWeight="bold" color="text.primary">
          Let's get started!
        </Text>
      </HStack>

      {isLoading ? (
        <VStack py="100px" gap="20px">
          <Spinner size="xl" color="primary" borderWidth="4px" />
          <Text fontSize="18px" color="text.muted">
            Loading products...
          </Text>
        </VStack>
      ) : (
        <Grid
          templateColumns={{
            base: "1fr",
            xl: "2fr 1fr",
          }}
          gap={{
            base: "0",
            md: "24px",
          }}
          alignItems="start"
        >
          <Box>
            <AccordionStep productsData={productsData} />
          </Box>

          <Box
            position={{
              lg: "sticky",
            }}
            top="24px"
          >
            <Summary productsData={productsData} />
          </Box>
        </Grid>
      )}
    </Container>
  );
};

export default BundleBuilder;
