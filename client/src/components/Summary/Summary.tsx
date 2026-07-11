import {
  Box,
  Heading,
  Text,
  VStack,
  HStack,
  Image,
  Button,
} from "@chakra-ui/react";
import { memo, useMemo, useCallback, type JSX } from "react";
import { useBuilder } from "../../hooks/useBuilder";
import { CarbonDeliveryIcon } from "../../assets/icons/CarbonDeliveryIcon";
import { QuantityStepper } from "../QuantityStepper/QuantityStepper";
import { plans } from "../../data/plans";
import productsDataFallback from "../../data/products.json";
import { CamUnlimitedIcon } from "../../assets/icons/CamUnlimitedIcon";
import { toaster } from "../Toaster/Toaster";
import type {
  ProductsData,
  Product,
  SelectedProduct,
} from "../../types/product.types";

// Map category IDs to display names
const categoryLabels: Record<string, string> = {
  cameras: "CAMERAS",
  sensors: "SENSORS",
  accessories: "ACCESSORIES",
  plans: "PLAN",
};

interface SummaryProps {
  productsData?: ProductsData;
}

const SummaryComponent = ({ productsData }: SummaryProps): JSX.Element => {
  const {
    selectedProducts,
    updateProduct,
    removeProduct,
    totalPrice,
    saveCart,
  } = useBuilder();

  // Group products by category (memoized)
  const productsByCategory = useMemo(() => {
    return plans.reduce(
      (acc, plan) => {
        const categoryProducts = selectedProducts.filter(
          (p) => p.categoryId === plan.categoryId,
        );
        if (categoryProducts.length > 0) {
          acc[plan.categoryId] = categoryProducts;
        }
        return acc;
      },
      {} as Record<string, SelectedProduct[]>,
    );
  }, [selectedProducts]);

  // Use API data if available, otherwise fallback to local JSON
  const dataSource = productsData || productsDataFallback;

  // Get product details from products data (memoized)
  const getProductDetails = useCallback(
    (productId: string): Product | null => {
      for (const category of dataSource.categories) {
        const product = category.products.find((p) => p.id === productId);
        if (product) return product as Product;
      }
      return null;
    },
    [dataSource],
  );

  // Get product image based on variant (memoized)
  const getProductImage = useCallback(
    (productId: string, variant?: string): string => {
      const product = getProductDetails(productId);
      if (!product) return "";

      if (variant && product.variants.length > 0) {
        const variantData = product.variants.find((v) => v.color === variant);
        return variantData?.image || product.image;
      }
      return product.image;
    },
    [getProductDetails],
  );

  const handleQuantityChange = useCallback(
    (
      productId: string,
      variant: string | undefined,
      newQuantity: number,
    ): void => {
      if (newQuantity > 0) {
        updateProduct(productId, { quantity: newQuantity }, variant);
      } else {
        removeProduct(productId, variant);
      }
    },
    [updateProduct, removeProduct],
  );

  // Handle checkout
  const handleCheckout = useCallback((): void => {
    toaster.create({
      title: "Thank you! Your system is ready for checkout.",
      type: "success",
    });
  }, []);

  // Handle save cart
  const handleSaveCart = useCallback(async (): Promise<void> => {
    try {
      await saveCart();
      toaster.create({
        title: "Saved successfully",
        description: "Your cart has been saved to the server.",
        type: "success",
      });
    } catch {
      // Fallback: Save to localStorage when server fails
      try {
        const cartData = {
          products: selectedProducts,
          savedAt: new Date().toISOString(),
        };
        localStorage.setItem("wyze-cart-backup", JSON.stringify(cartData));

        toaster.create({
          title: "Saved locally",
          description:
            "Server is unavailable. Your cart has been saved to your browser.",
          type: "warning",
        });
      } catch {
        toaster.create({
          title: "Failed to save",
          description: "Unable to save your cart. Please try again later.",
          type: "error",
        });
      }
    }
  }, [saveCart, selectedProducts]);

  // Calculate original total for strikethrough (memoized)
  const originalTotal = useMemo(() => {
    return selectedProducts.reduce((sum, product) => {
      const details = getProductDetails(product.productId);
      const originalPrice = details?.originalPrice || details?.price || 0;
      return sum + originalPrice * product.quantity;
    }, 0);
  }, [selectedProducts, getProductDetails]);

  const savings = useMemo(
    () => originalTotal - totalPrice,
    [originalTotal, totalPrice],
  );

  return (
    <VStack
      align="start"
      gap="5px"
      borderRadius={{ base: "0", md: "10px" }}
      bg="bg.primary"
      pt="15px"
      borderTop={{ base: ".5px solid", md: "none" }}
      borderColor={"border.primary"}
      role="region"
      aria-label="Order summary"
    >
      <Text
        fontSize="12px"
        fontWeight="500"
        color="text.section"
        letterSpacing="0.5px"
        px="15px"
        as="h2"
      >
        REVIEW
      </Text>
      <VStack
        w="full"
        align="start"
        gap={{ base: "10px", lg: "52px", xl: "10px" }}
        p="20px 20px 31px"
        flexDirection={{ base: "column", lg: "row", xl: "column" }}
      >
        <VStack align="start" gap="10px">
          <VStack align="start">
            <Heading fontSize="28px" fontWeight="600" color="text.primary">
              Your security system
            </Heading>
            <Text
              fontSize="14px"
              color="text.primary"
              lineHeight="130%"
              opacity="75%"
            >
              Review your personalized protection system designed to keep what
              matters most safe.
            </Text>
          </VStack>
          <VStack align="start" gap="10px" w="full">
            {plans
              .filter((plan) => plan.categoryId !== "plans")
              .map((plan) => {
                const categoryProducts = productsByCategory[plan.categoryId];
                if (!categoryProducts) return null;

                return (
                  <VStack
                    key={plan.categoryId}
                    align="start"
                    gap="8px"
                    w="full"
                    borderTop="1px solid"
                    borderColor="border.divider"
                    pt="15px"
                  >
                    <Text fontSize="12px" fontWeight="400" color="text.section">
                      {categoryLabels[plan.categoryId] ||
                        plan.categoryId.toUpperCase()}
                    </Text>
                    <VStack align="start" gap="12px" w="full">
                      {categoryProducts.map((product) => {
                        const details = getProductDetails(product.productId);
                        const productImage = getProductImage(
                          product.productId,
                          product.variant,
                        );

                        return (
                          <HStack
                            key={`${product.productId}-${product.variant || "default"}`}
                            w="full"
                            justify="space-between"
                            align="center"
                            gap="12px"
                          >
                            <HStack w="full" justifyContent="space-between">
                              {/* Product Image and Name */}
                              <HStack gap="12px" flex="1">
                                <Box
                                  w="40px"
                                  h="40px"
                                  bg="white"
                                  borderRadius="8px"
                                  display="flex"
                                  flexShrink="0"
                                  alignItems="center"
                                  justifyContent="center"
                                  overflow="hidden"
                                >
                                  <Image
                                    src={productImage}
                                    alt={product.name}
                                    w="full"
                                    h="full"
                                    objectFit="cover"
                                  />
                                </Box>
                                <Text
                                  fontSize="14px"
                                  fontWeight="500"
                                  color="text.heading"
                                >
                                  {product.name}
                                </Text>
                              </HStack>
                              {/* Quantity Stepper */}
                              <QuantityStepper
                                quantity={product.quantity}
                                onQuantityChange={(qty) =>
                                  handleQuantityChange(
                                    product.productId,
                                    product.variant,
                                    qty,
                                  )
                                }
                              />
                            </HStack>
                            {/* Price */}
                            <VStack align="end" gap={0}>
                              {details?.originalPrice && (
                                <Text
                                  fontSize="14px"
                                  fontWeight="500"
                                  color="text.price"
                                  textDecoration="line-through"
                                  lineHeight="100%"
                                >
                                  $
                                  {(
                                    details.originalPrice * product.quantity
                                  ).toFixed(2)}
                                </Text>
                              )}
                              <Text
                                fontSize="14px"
                                fontWeight="500"
                                color="primary"
                              >
                                {details?.isFree
                                  ? "FREE"
                                  : `$${(product.price * product.quantity).toFixed(2)}`}
                                {details?.priceType === "monthly" && "/mo"}
                              </Text>
                            </VStack>
                          </HStack>
                        );
                      })}
                    </VStack>
                  </VStack>
                );
              })}

            {/* Render Plans at the end */}
            {productsByCategory["plans"] &&
              productsByCategory["plans"].length > 0 && (
                <VStack
                  align="start"
                  gap="8px"
                  w="full"
                  borderTop="1px solid"
                  borderColor="border.divider"
                  pt="15px"
                >
                  <Text fontSize="12px" fontWeight="400" color="text.section">
                    PLAN
                  </Text>

                  {productsByCategory["plans"].map((product) => {
                    const details = getProductDetails(product.productId);

                    return (
                      <HStack
                        key={product.productId}
                        w="full"
                        justify="space-between"
                        align="center"
                        gap="12px"
                      >
                        {/* Plan Icon and Name */}
                        <HStack gap="4px" flex="1">
                          <CamUnlimitedIcon />
                          <Text
                            fontSize="14px"
                            fontWeight="500"
                            color="text.heading"
                          >
                            Cam{" "}
                            <Text as="span" color="primary">
                              Unlimited
                            </Text>
                          </Text>
                        </HStack>

                        {/* Price (no quantity stepper for plans) */}
                        <VStack align="end" gap={0} minW="120px">
                          {details?.originalPrice && (
                            <Text
                              fontSize="14px"
                              fontWeight="500"
                              color="text.price"
                              textDecoration="line-through"
                              lineHeight="100%"
                            >
                              ${details.originalPrice.toFixed(2)}
                              {details?.priceType === "monthly" && "/mo"}
                            </Text>
                          )}
                          <Text
                            fontSize="14px"
                            fontWeight="500"
                            color="primary"
                          >
                            ${product.price.toFixed(2)}
                            {details?.priceType === "monthly" && "/mo"}
                          </Text>
                        </VStack>
                      </HStack>
                    );
                  })}
                </VStack>
              )}

            {/* Fast Shipping Section */}
            {selectedProducts.length > 0 && (
              <HStack
                w="full"
                justify="space-between"
                align="center"
                gap="8px"
                borderTop="1px solid"
                borderColor="border.divider"
                pt="15px"
              >
                <HStack gap="12px">
                  <HStack
                    w="41px"
                    h="41px"
                    bg="white"
                    alignItems="center"
                    justifyContent="center"
                    borderRadius="5px"
                  >
                    <CarbonDeliveryIcon />
                  </HStack>
                  <Text fontSize="14px" fontWeight="500" color="text.heading">
                    Fast Shipping
                  </Text>
                </HStack>

                <VStack align="end" gap={0}>
                  <Text
                    fontSize="14px"
                    color="text.price"
                    textDecoration="line-through"
                    lineHeight="100%"
                  >
                    $5.99
                  </Text>
                  <Text fontSize="14px" fontWeight="500" color="primary">
                    FREE
                  </Text>
                </VStack>
              </HStack>
            )}
          </VStack>
        </VStack>
        {/* Total Section */}
        {selectedProducts.length > 0 && (
          <VStack align="start" w="full" gap="8px">
            <VStack align="start" w="full" gap="4px">
              {/* Badge and Total Row */}
              <HStack
                w="full"
                justify="space-between"
                align="start"
                flexWrap={{ base: "nowrap", lg: "wrap", xl: "nowrap" }}
              >
                <HStack w="full" align="center" gap="25px">
                  {/* Satisfaction Badge */}
                  <Image
                    src="/src/assets/images/badges/Satisfaction-Badge-05.png"
                    alt="100% Wyze satisfaction guarantee"
                    w={{ base: "78px", lg: "131px", xl: "78px" }}
                    h={{ base: "78px", lg: "131px", xl: "78px" }}
                    objectFit="contain"
                    loading="lazy"
                  />
                  <VStack
                    alignItems="start"
                    justifyContent="center"
                    gap="16px"
                    display={{ base: "none", lg: "flex", xl: "none" }}
                  >
                    <Text
                      fontWeight="600"
                      fontSize="18px"
                      lineHeight="110%"
                      color="text.primary"
                    >
                      30-day hassle-free returns
                    </Text>
                    <Text
                      fontWeight="400"
                      fontSize="18px"
                      lineHeight="110%"
                      color="text.primary"
                    >
                      If you're not totally in love with the product, we will
                      refund you 100%.
                    </Text>
                  </VStack>
                </HStack>
                {/* Total and Price */}
                <VStack
                  align="end"
                  justifyContent="space-between"
                  flexDirection={{ base: "column", lg: "row", xl: "column" }}
                  gap="8px"
                  w={{ base: "auto", lg: "full", xl: "auto" }}
                >
                  <Text
                    fontSize="12px"
                    fontWeight="500"
                    bg="primary"
                    color="white"
                    p="5px 8px"
                    borderRadius="3px"
                    lineHeight="100%"
                    letterSpacing="-5%"
                  >
                    as low as $19.19/mo
                  </Text>
                  <HStack gap="8px">
                    {savings > 0 && (
                      <Text
                        fontSize="18px"
                        color="text.price"
                        textDecoration="line-through"
                        fontWeight="500"
                      >
                        ${originalTotal.toFixed(2)}
                      </Text>
                    )}
                    <Text fontSize="24px" fontWeight="700" color="primary">
                      ${totalPrice.toFixed(2)}
                    </Text>
                  </HStack>
                </VStack>
              </HStack>
              <VStack
                align="center"
                justifyContent="center"
                w="full"
                gap="4px"
                pt="10px"
              >
                {/* Congrats Message */}
                {savings > 0 && (
                  <Text
                    fontSize="12px"
                    color="success"
                    fontWeight="600"
                    w="full"
                    textAlign="center"
                    lineHeight="100%"
                    letterSpacing="-.06px"
                  >
                    Congrats! You're saving ${savings.toFixed(2)} on your
                    security bundle!
                  </Text>
                )}

                {/* Checkout Button */}
                <Button
                  onClick={handleCheckout}
                  w="full"
                  bg="primary"
                  color="white"
                  borderRadius="4px"
                  p="13px 16px"
                  fontSize="17px"
                  fontWeight="700"
                  _hover={{
                    bg: "primary",
                    opacity: 0.9,
                  }}
                >
                  Checkout
                </Button>
              </VStack>
            </VStack>
            {/* Save for Later Link */}
            <Text
              as="button"
              onClick={handleSaveCart}
              w="full"
              textAlign="center"
              fontSize="14px"
              color="text.muted"
              textDecoration="underline"
              fontStyle="italic"
              cursor="pointer"
              _hover={{
                color: "text.heading",
              }}
            >
              Save my system for later
            </Text>
          </VStack>
        )}
      </VStack>
    </VStack>
  );
};

// Memoize component
const Summary = memo(SummaryComponent);

export default Summary;
