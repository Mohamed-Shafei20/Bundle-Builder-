import { Box, HStack, VStack, Text, Image, Link } from "@chakra-ui/react";
import { memo, type JSX } from "react";
import { VariantSelector } from "../VariantSelector/VariantSelector";
import { QuantityStepper } from "../QuantityStepper/QuantityStepper";
import { useBuilder } from "../../hooks/useBuilder";
import { CamUnlimitedIcon } from "../../assets/icons/CamUnlimitedIcon";
import type { Product } from "../../types/product.types";

interface ProductCardProps {
  product: Product;
  categoryId: string;
}

const ProductCardComponent = ({
  product,
  categoryId,
}: ProductCardProps): JSX.Element => {
  const { addProduct, removeProduct, selectedProducts } = useBuilder();

  // Check if this is a plan product
  const isPlan = categoryId === "plans";

  // Get current product from context
  const contextProduct = selectedProducts.find(
    (p) => p.productId === product.id,
  );

  const quantity = contextProduct?.quantity || 0;
  const selectedVariant = contextProduct?.variant || "";
  const isSelected = quantity > 0;

  const currentImage =
    product.variants.find((v) => v.color === selectedVariant)?.image ||
    product.image;

  // Handle plan selection (toggle on/off)
  const handlePlanClick = (): void => {
    if (isSelected) {
      removeProduct(product.id, undefined);
    } else {
      addProduct({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        variant: undefined,
        categoryId: categoryId,
      });
    }
  };

  // Handle quantity change
  const handleQuantityChange = (newQuantity: number): void => {
    if (newQuantity > 0) {
      // Auto-select first variant when quantity becomes > 0 and no variant is selected
      const variantToUse =
        selectedVariant ||
        (product.variants.length > 0 ? product.variants[0].color : undefined);

      addProduct({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: newQuantity,
        variant: variantToUse,
        categoryId: categoryId,
      });
    } else {
      removeProduct(product.id, selectedVariant || undefined);
    }
  };

  // Handle variant change
  const handleVariantChange = (newVariant: string): void => {
    if (quantity > 0) {
      // Remove old variant and add new one
      removeProduct(product.id, selectedVariant || undefined);
      addProduct({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity,
        variant: newVariant,
        categoryId: categoryId,
      });
    }
  };

  // Render Plan Card (radio button style)
  if (isPlan) {
    return (
      <Box
        as="button"
        onClick={handlePlanClick}
        w="full"
        minW="0"
        maxW="full"
        h="full"
        borderWidth="2px"
        borderColor={isSelected ? "primary" : "border.gray"}
        borderRadius="13px"
        p="20px"
        bg="white"
        display="flex"
        alignItems="center"
        flexWrap="wrap"
        justifyContent={{
          base: "space-between",
          lg: "end",
          xl: "space-between",
        }}
        cursor="pointer"
        role="radio"
        aria-checked={isSelected}
        aria-label={`${product.name} plan - $${product.price.toFixed(2)}${product.priceType === "monthly" ? " per month" : ""}`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handlePlanClick();
          }
        }}
        _hover={{
          borderColor: "border.primary",
        }}
        _focus={{
          outline: "2px solid",
          outlineColor: "primary",
          outlineOffset: "2px",
        }}
      >
        <HStack gap="4px">
          <CamUnlimitedIcon />
          <HStack gap="4px">
            <Text fontSize="16px" fontWeight="500" color="text.heading">
              {product.name.split(" ")[0]}
            </Text>
            <Text color="primary">{product.name.split(" ")[1]}</Text>
          </HStack>
        </HStack>

        <VStack align="end" gap={0}>
          {product.originalPrice && (
            <Text
              fontSize="14px"
              color="text.muted"
              textDecoration="line-through"
              aria-label={`Original price $${product.originalPrice.toFixed(2)}`}
            >
              ${product.originalPrice.toFixed(2)}
              {product.priceType === "monthly" && "/mo"}
            </Text>
          )}
          <Text
            fontSize="18px"
            fontWeight="600"
            color="primary"
            aria-label={`Current price $${product.price.toFixed(2)}${product.priceType === "monthly" ? " per month" : ""}`}
          >
            ${product.price.toFixed(2)}
            {product.priceType === "monthly" && "/mo"}
          </Text>
        </VStack>
      </Box>
    );
  }

  // Render regular Product Card
  return (
    <Box
      w="full"
      minW="0"
      maxW="full"
      h="full"
      borderWidth="2px"
      borderColor={quantity > 0 ? "primary" : "border.gray"}
      borderRadius="13px"
      p="11px"
      bg="white"
      position="relative"
      display="flex"
      flexDirection="column"
      overflow="hidden"
      role="article"
      aria-label={`${product.name} product card`}
    >
      <HStack
        align="start"
        gap="19px"
        w="full"
        flexDirection={{ base: "row", md: "column", xl: "row" }}
        flex="1"
        minW="0"
      >
        <VStack
          flexShrink={0}
          align="start"
          gap={2}
          w={{ base: "auto", md: "full", xl: "auto" }}
        >
          {/* Discount Badge */}

          <Box
            w={{ base: "101px", md: "full", xl: "101px" }}
            h="137px"
            position="relative"
          >
            {product.discount && (
              <Box
                bg="primary"
                color="white"
                p="3px 6px"
                borderRadius="10px"
                fontSize="12px"
                fontWeight="600"
                position="absolute"
                top="2px"
                left="2px"
                lineHeight="100%"
                role="status"
                aria-label={`Save ${product.discount} percent`}
              >
                Save {product.discount}%
              </Box>
            )}
            <Image
              src={currentImage}
              alt={product.name}
              w="full"
              h="full"
              objectFit="contain"
              loading="lazy"
            />
          </Box>
        </VStack>

        <VStack
          w={{ base: "auto", md: "full", xl: "auto" }}
          align="start"
          flex="1"
          gap="8px"
          minW="0"
          overflow="hidden"
        >
          <Text
            fontSize="16px"
            fontWeight="600"
            color="text.primary"
            lineHeight="100%"
            as="h3"
          >
            {product.name}
          </Text>

          <Text
            fontSize="12px"
            fontWeight="500"
            color="text.primary"
            lineHeight="130%"
          >
            <Text as="span" opacity="75%">
              {product.description}{" "}
            </Text>
            <Link
              href={product.learnMoreUrl}
              color="primary"
              fontSize="12px"
              fontWeight="400"
              textDecoration="underline"
              opacity="100%"
              aria-label={`Learn more about ${product.name}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Learn More
            </Link>
          </Text>

          {product.variants.length > 0 && (
            <Box w="full" minW="0" overflow="hidden">
              <VariantSelector
                variants={product.variants}
                selectedVariant={selectedVariant}
                onVariantChange={handleVariantChange}
              />
            </Box>
          )}

          <HStack
            w="full"
            justify="space-between"
            gap="10px"
            flexShrink={0}
            flexWrap="wrap"
          >
            <QuantityStepper
              quantity={quantity}
              onQuantityChange={handleQuantityChange}
            />

            <VStack align="end" gap="3px" flexShrink={0}>
              {product.originalPrice && !product.isFree && (
                <Text
                  fontSize="16px"
                  color="red.500"
                  textDecoration="line-through"
                  fontWeight="400"
                  lineHeight="100%"
                  whiteSpace="nowrap"
                  aria-label={`Original price $${product.originalPrice.toFixed(2)}`}
                >
                  ${product.originalPrice.toFixed(2)}
                  {product.priceType === "monthly" && "/mo"}
                </Text>
              )}
              <Text
                fontSize="16px"
                fontWeight="400"
                color="text.body"
                lineHeight="100%"
                whiteSpace="nowrap"
                aria-label={
                  product.isFree
                    ? "Free"
                    : `Price $${product.price.toFixed(2)}${product.priceType === "monthly" ? " per month" : ""}`
                }
              >
                {product.isFree ? (
                  "FREE"
                ) : (
                  <>
                    ${product.price.toFixed(2)}
                    {product.priceType === "monthly" && "/mo"}
                  </>
                )}
              </Text>
            </VStack>
          </HStack>
        </VStack>
      </HStack>
    </Box>
  );
};

// Memoize the component to prevent unnecessary re-renders
export const ProductCard = memo(ProductCardComponent);
