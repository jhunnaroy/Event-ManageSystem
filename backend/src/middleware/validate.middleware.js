import ApiError from "../utils/ApiError.js";

const validate = (schema) => (req, res, next) => {
    try {
        const result = schema.safeParse(req.body);

        // If validation fails
        if (!result.success) {
            const errors = result.error.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message,
            }));

            return next(
                new ApiError(400, "Validation failed", errors)
            );
        }

        // Replace request body with validated data
        req.body = result.data;

        next();
    } catch (error) {
        next(error);
    }
};

export default validate;