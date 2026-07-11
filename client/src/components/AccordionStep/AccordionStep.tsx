import {
  Accordion,
  Box,
  VStack,
  Text,
  HStack,
  Button,
  Grid,
} from "@chakra-ui/react";
import { memo, type JSX } from "react";
import { plans } from "../../data/plans";
import { useState } from "react";
import { ArrowDownIcon } from "../../assets/icons/ArrowDownIcon";
import { ProductCard } from "../ProductCard/ProductCard";
import { useBuilder } from "../../hooks/useBuilder";
import type { ProductsData, Product } from "../../types/product.types";
import products from "../../data/products.json";

const AccordionIndicator = ({ isOpen }: { isOpen: boolean }): JSX.Element => {
  return (
    <Box
      transition="transform 0.2s"
      transform={isOpen ? "rotate(0deg)" : "rotate(180deg)"}
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <ArrowDownIcon />
    </Box>
  );
};

interface AccordionStepProps {
  productsData?: ProductsData;
}

const AccordionStepComponent = ({
  productsData,
}: AccordionStepProps): JSX.Element => {
  const [value, setValue] = useState<string[]>([plans[0].title]);
  const { selectedProducts } = useBuilder();

  // Use fallback products data if no data provided
  const finalProductsData = productsData || products;

  // Helper function to count selected products in a category
  const getSelectedCountForCategory = (categoryId: string): number => {
    return selectedProducts.filter((p) => p.categoryId === categoryId).length;
  };

  // Function to go to next step
  const goToNextStep = (currentIndex: number): void => {
    if (currentIndex < plans.length - 1) {
      setValue([plans[currentIndex + 1].title]);
    }
  };

  // No data state
  if (!finalProductsData) {
    return (
      <Box p="20px" textAlign="center">
        <Text>No products available</Text>
      </Box>
    );
  }

  return (
    <Box borderWidth="none" bg="white">
      <Accordion.Root
        collapsible
        value={value}
        onValueChange={(e) => setValue(e.value)}
      >
        {plans.map((plan, index) => {
          const isPreviousOfOpen = value[0] === plans[index + 1]?.title;
          const category = finalProductsData.categories.find(
            (cat) => cat.id === plan.categoryId,
          );
          const categoryProducts: Product[] = category?.products || [];
          const selectedCount = getSelectedCountForCategory(plan.categoryId);

          return (
            <VStack
              key={plan.id}
              w="full"
              alignItems="start"
              justifyContent="start"
            >
              <Accordion.Item
                key={index}
                value={plan.title}
                w="full"
                bg="transparent"
                _open={{
                  bg: "bg.primary",
                  borderRadius: { base: "0", md: "10px" },
                  borderColor: "white",
                }}
                borderColor="border.primary"
                borderBottom={isPreviousOfOpen ? "none" : ".5px solid"}
              >
                <VStack align="start" w="full" gap="5px">
                  <Text
                    color="text.muted"
                    fontSize="10px"
                    fontWeight="500"
                    p="13px 15px 0 15px"
                    pt={{ base: "5px", md: "13px" }}
                    lineHeight="100%"
                    letterSpacing="1.6px"
                    as="label"
                  >
                    Step {index + 1} of {plans.length}
                  </Text>
                  <Accordion.ItemTrigger
                    borderTop=".5px solid"
                    borderColor="border.primary"
                    borderRadius="0"
                    p="20px 15px 15px"
                    aria-label={`${plan.title} - ${selectedCount > 0 ? `${selectedCount} selected` : "No items selected"}`}
                  >
                    <plan.icon />
                    <Text
                      color="text.heading"
                      fontSize="22px"
                      fontWeight="600"
                      flex="1"
                      as="h2"
                    >
                      {plan.title}
                    </Text>
                    <HStack>
                      {selectedCount > 0 && (
                        <Text
                          fontWeight="500"
                          fontSize="14px"
                          color="primary"
                          aria-live="polite"
                        >
                          {selectedCount} selected
                        </Text>
                      )}
                      <AccordionIndicator isOpen={value.includes(plan.title)} />
                    </HStack>
                  </Accordion.ItemTrigger>
                  <Accordion.ItemContent p="0 15px 15px" w="full">
                    <VStack w="full" gap="15px">
                      <Grid
                        gridTemplateColumns={{
                          base: "1fr",
                          md: "repeat(2, 1fr)",
                          lg: "repeat(5, 1fr)",
                          xl: "repeat(2, 1fr)",
                        }}
                        gap="15px"
                        w="full"
                        role="list"
                        aria-label={`${plan.title} products`}
                      >
                        {categoryProducts.map((product: Product) => (
                          <Box key={product.id} minW="0" role="listitem">
                            <ProductCard
                              product={product}
                              categoryId={plan.categoryId}
                            />
                          </Box>
                        ))}
                      </Grid>

                      {/* Next Button */}
                      {index < plans.length - 1 && (
                        <HStack justifyContent="center" w="full">
                          <Button
                            onClick={() => goToNextStep(index)}
                            bg="white"
                            color="primary"
                            border="2px solid"
                            borderColor="primary"
                            borderRadius="10px"
                            px="40px"
                            py="20px"
                            fontSize="18px"
                            fontWeight="500"
                            aria-label={`Go to next step: ${plans[index + 1].title}`}
                            _hover={{
                              bg: "primary",
                              color: "white",
                            }}
                            _focus={{
                              outline: "2px solid",
                              outlineColor: "primary",
                              outlineOffset: "2px",
                            }}
                          >
                            Next: {plans[index + 1].title}
                          </Button>
                        </HStack>
                      )}
                    </VStack>
                  </Accordion.ItemContent>
                </VStack>
              </Accordion.Item>
            </VStack>
          );
        })}
      </Accordion.Root>
    </Box>
  );
};

// Memoize component
const AccordionStep = memo(AccordionStepComponent);

export default AccordionStep;
