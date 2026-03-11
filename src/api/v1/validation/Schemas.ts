import Joi from "joi";

// Events operation schemas organized by request part
export const eventSchemas = {
    // POST /event - Create new event
    create: {
        body: Joi.object({
            name: Joi.string().min(3).required().messages({
                "any.required": 'Validation error: "name" is required',
                "string.empty": 'Validation error: "name" cannot be empty',
                "string.min": 'Validation error: "name" length must be at least 3 characters long',
            }),
            status: Joi.string().valid("active", "cancelled", "completed").default("active").messages({
                "any.only": 'Validation error: "status" must be one of [active, cancelled, completed]',
            }),
        }),
    },

    // // GET /event/:id - Get single event
    // getById: {
    //     params: Joi.object({
    //         id: Joi.string().required().messages({
    //             "any.required": 'Validation error: "id" is required',
    //         }),
    //     }),
    // },

//     // PUT /event/:id - Update event
//     update: {
//         params: Joi.object({
//             id: Joi.string().required().messages({
//                 "any.required": 'Validation error: "id" is required',
//             }),
//         }),
//         body: Joi.object({
//             name: Joi.string().min(3).optional(),
//             date: Joi.string().isoDate().optional(),
//             capacity: Joi.number().integer().min(5).optional(),
//             status: Joi.string().valid("active", "cancelled", "completed").optional(),
//             category: Joi.string().valid("conference", "workshop", "meetup", "seminar", "general").optional(),
//         }).min(1),
//     },

//     // DELETE /event/:id - Delete event
//     delete: {
//         params: Joi.object({
//             id: Joi.string().required().messages({
//                 "any.required": 'Validation error: "id" is required',
//             }),
//         }),
//     },

    // GET /event - List events with filtering
    list: {
        query: Joi.object({
            page: Joi.number().integer().min(1).default(1),
            limit: Joi.number().integer().min(1).max(100).default(10),
            status: Joi.string().optional(),
            sortBy: Joi.string().valid("createdAt", "name").default("createdAt"),
            sortOrder: Joi.string().valid("asc", "desc").default("desc"),
        }),
    },
};