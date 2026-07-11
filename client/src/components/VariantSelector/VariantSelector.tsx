import { HStack, Box, Text, Image } from "@chakra-ui/react";
import { memo, type JSX } from "react";
import type { ProductVariant } from "../../types/product.types";

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedVariant: string;
  onVariantChange: (color: string) => void;
}

const VariantSelectorComponent = ({
  variants,
  selectedVariant,
  onVariantChange,
}: VariantSelectorProps): JSX.Element => {
  return (
    <HStack
      gap="6px"
      flexWrap="wrap"
      role="radiogroup"
      aria-label="Product color variants"
    >
      {variants.map((variant) => {
        const isSelected = selectedVariant === variant.color;
        return (
          <HStack
            key={variant.color}
            as="button"
            cursor="pointer"
            onClick={() => onVariantChange(variant.color)}
            gap="0"
            px="3px"
            py="1px"
            borderWidth="1px"
            borderColor={isSelected ? "border.selected" : "border.secondary"}
            borderRadius="2px"
            bg={isSelected ? "bg.selected" : "white"}
            role="radio"
            aria-checked={isSelected}
            aria-label={`${variant.color} color variant`}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onVariantChange(variant.color);
              }
            }}
            _hover={{
              borderColor: isSelected ? "border.selected" : "border.hover",
            }}
            _focus={{
              outline: "2px solid",
              outlineColor: "primary",
              outlineOffset: "1px",
            }}
            transition="all 0.2s"
          >
            <Box position="relative" w="24px" h="24px" flexShrink={0}>
              <Image
                src={variant.image}
                alt={`${variant.color} variant preview`}
                w="full"
                h="full"
                loading="lazy"
              />
            </Box>

            <Text fontSize="10px" fontWeight={"400"} color="text.heading">
              {variant.color}
            </Text>
          </HStack>
        );
      })}
    </HStack>
  );
};

// Memoize component
export const VariantSelector = memo(VariantSelectorComponent);
