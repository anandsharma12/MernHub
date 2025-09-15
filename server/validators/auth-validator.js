const { z } = require("zod");

// validation login schema
const loginSchema = z.object({
  email: z
    .string({
      required_error: "Name is required",
    })
    .trim()
    .email({ message: "Invalid email address" })
    .min(10, { message: "email must be atleast of 10 chars" })
    .max(255, { message: "email must not be more than 255 chars" }),
  password: z
    .string({
      required_error: "Name is required",
    })
    .min(7, { message: "password must be atleast of 7 chars" })
    .max(1024, { message: "password must not be more than 255 chars" }),
});

// validation  signupSchema
const signupSchema = loginSchema.extend({
  username: z
    .string({
      required_error: "Name is required",
    })
    .trim()
    .min(3, { message: "Name must be atleast of 3 chars" })
    .max(255, { message: "Name must not be more than 255 chars" }),
  phone: z
    .string({
      required_error: "Name is required",
    })
    .trim()
    .min(10, { message: "phone must be atleast of 10 chars" })
    .max(20, { message: "phone must not be more than 255 chars" }),
});

module.exports = { signupSchema, loginSchema };
