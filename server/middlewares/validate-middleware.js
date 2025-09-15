const { z } = require("zod");

const validate = (schema) => async (req, res, next) => {
  try {
    req.body = await schema.parseAsync(req.body);
    next();
  } catch (err) {
    if (err instanceof z.ZodError) {
      const errors = {};
      err.issues.forEach((issue) => {
        errors[issue.path[0]] = issue.message;
      });

      const error = {
        status: 422,
        message: "Fill the input properly",
        extraDetails: errors, // send all errors
      };

      return next(error);
    }
    next(err);
  }
};

module.exports = validate;
