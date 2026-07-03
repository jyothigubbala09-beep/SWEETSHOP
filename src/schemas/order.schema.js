import { z } from "zod";

// Pattern for a standard Indian/generic mobile number (starts with optional country code, followed by 10 digits)
const phoneRegex = /^(?:\+?\d{1,3}[- ]?)?\d{10}$/;

export const orderSchema = z.object({
  customer: z.object({
    name: z.string({
      required_error: "Customer name is required",
    })
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name cannot exceed 100 characters"),
    
    email: z.string({
      required_error: "Customer email is required",
    })
    .email("Invalid email address"),
    
    phone: z.string({
      required_error: "Customer phone number is required",
    })
    .regex(phoneRegex, "Phone number must be a valid 10-digit number"),
    
    address: z.string({
      required_error: "Delivery address is required",
    })
    .min(10, "Delivery address must be at least 10 characters long"),
  }),
  
  items: z.array(
    z.object({
      productId: z.string({
        required_error: "Product ID is required",
      }),
      quantity: z.number({
        required_error: "Quantity is required",
      })
      .int("Quantity must be a whole number")
      .min(1, "Quantity must be at least 1"),
      price: z.number({
        required_error: "Price is required",
      })
      .positive("Price must be a positive number"),
      weight: z.number().optional(),
    })
  )
  .min(1, "Order must contain at least one item"),
  
  totalPrice: z.number({
    required_error: "Total price is required",
  })
  .nonnegative("Total price cannot be negative"),
});

export const checkoutSessionSchema = z.object({
  items: z.array(
    z.object({
      productId: z.string({
        required_error: "Product ID is required",
      }),
      quantity: z.number({
        required_error: "Quantity is required",
      })
      .int("Quantity must be a whole number")
      .min(1, "Quantity must be at least 1"),
      weight: z.number().optional(),
    })
  )
  .min(1, "Checkout must contain at least one item"),
  
  successUrl: z.string().url("Success URL must be a valid URL"),
  cancelUrl: z.string().url("Cancel URL must be a valid URL"),
});
