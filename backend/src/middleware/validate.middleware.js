const validate = (schemaOrSchemas) => {
  return (req, res, next) => {
    const hasKeys =
      schemaOrSchemas &&
      (schemaOrSchemas.body || schemaOrSchemas.params || schemaOrSchemas.query);

    if (hasKeys) {
      if (schemaOrSchemas.body) {
        const result = schemaOrSchemas.body.safeParse(req.body);
        if (!result.success) {
          return res.status(400).json({
            success: false,
            message: "Validation Failed",
            errors: result.error.flatten().fieldErrors,
          });
        }
        req.body = result.data;
      }

      if (schemaOrSchemas.params) {
        const result = schemaOrSchemas.params.safeParse(req.params);
        if (!result.success) {
          return res.status(400).json({
            success: false,
            message: "Validation Failed",
            errors: result.error.flatten().fieldErrors,
          });
        }
        req.params = result.data;
      }

      if (schemaOrSchemas.query) {
        const result = schemaOrSchemas.query.safeParse(req.query);
        if (!result.success) {
          return res.status(400).json({
            success: false,
            message: "Validation Failed",
            errors: result.error.flatten().fieldErrors,
          });
        }
        req.query = result.data;
      }
    } else if (schemaOrSchemas) {
      const result = schemaOrSchemas.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({
          success: false,
          message: "Validation Failed",
          errors: result.error.flatten().fieldErrors,
        });
      }
      req.body = result.data;
    }

    next();
  };
};

export default validate;
