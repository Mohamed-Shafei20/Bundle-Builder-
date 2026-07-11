import { HStack, Button, Text } from "@chakra-ui/react";
import { memo, type JSX } from "react";
import { MinusIcon } from "../../assets/icons/MinusIcon";
import { AddIcon } from "../../assets/icons/AddIcon";

interface QuantityStepperProps {
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  min?: number;
  max?: number;
}

const QuantityStepperComponent = ({
  quantity,
  onQuantityChange,
  min = 0,
  max = 99,
}: QuantityStepperProps): JSX.Element => {
  const handleDecrement = (): void => {
    if (quantity > min) {
      onQuantityChange(quantity - 1);
    }
  };

  const handleIncrement = (): void => {
    if (quantity < max) {
      onQuantityChange(quantity + 1);
    }
  };

  return (
    <HStack gap={"10px"} p="4px" role="group" aria-label="Quantity selector">
      <Button
        aria-label="Decrease quantity"
        onClick={handleDecrement}
        disabled={quantity <= min}
        w="20px"
        h="20px"
        minW="20px"
        minH="20px"
        p="0"
        borderRadius="4px"
        border="0"
        bg="bg.gray"
        display="flex"
        alignItems="center"
        justifyContent="center"
        _hover={{
          bg: "bg.hover",
        }}
        _focus={{
          outline: "2px solid",
          outlineColor: "primary",
          outlineOffset: "1px",
        }}
        _disabled={{
          opacity: 0.4,
          cursor: "not-allowed",
          bg: "white",
          border: "2px solid",
          borderColor: "border.gray",
        }}
        css={{
          "& svg": {
            width: "8px",
            height: "8px",
            flexShrink: 0,
          },
        }}
      >
        <MinusIcon width={8} height={8} />
      </Button>
      <Text
        fontSize="16px"
        fontWeight="400"
        color="text.heading"
        textAlign="center"
        aria-label={`Current quantity: ${quantity}`}
        role="status"
        aria-live="polite"
      >
        {quantity}
      </Text>
      <Button
        aria-label="Increase quantity"
        onClick={handleIncrement}
        disabled={quantity >= max}
        w="20px"
        h="20px"
        minW="20px"
        minH="20px"
        p="0"
        borderRadius="4px"
        border="0"
        bg="bg.gray"
        display="flex"
        alignItems="center"
        justifyContent="center"
        _hover={{
          bg: "bg.hover",
        }}
        _focus={{
          outline: "2px solid",
          outlineColor: "primary",
          outlineOffset: "1px",
        }}
        _disabled={{
          opacity: 0.4,
          cursor: "not-allowed",
        }}
        css={{
          "& svg": {
            width: "8px",
            height: "8px",
            flexShrink: 0,
          },
        }}
      >
        <AddIcon />
      </Button>
    </HStack>
  );
};

// Memoize component
export const QuantityStepper = memo(QuantityStepperComponent);
