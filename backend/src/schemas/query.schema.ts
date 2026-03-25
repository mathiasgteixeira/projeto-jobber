import Joi from 'joi';

const numericRangeSchema = Joi.object({
  gt: Joi.number().positive().precision(2),
  gte: Joi.number().positive().precision(2),
  lt: Joi.number().positive().precision(2),
  lte: Joi.number().positive().precision(2),
})
  .oxor('gt', 'gte')
  .oxor('lt', 'lte')
  .min(1);

const dateRangeSchema = Joi.object({
  gt: Joi.date(),
  gte: Joi.date(),
  lt: Joi.date(),
  lte: Joi.date(),
})
  .oxor('gt', 'gte')
  .oxor('lt', 'lte')
  .min(1);

const nullLiteralSchema = Joi.alternatives()
  .try(Joi.valid(null), Joi.string().valid('null'))
  .custom((value) => {
    if (value === 'null') return null;
    return value;
  });

export const QueryFilterSchema = {
  numericRange: numericRangeSchema,
  dateRange: dateRangeSchema,
  nullLiteral: nullLiteralSchema,
};
