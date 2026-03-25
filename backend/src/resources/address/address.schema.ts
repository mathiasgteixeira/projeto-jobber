import Joi from 'joi';
import {
  countrySchema,
  cepSchema,
  numberSchema,
  publicPlaceSchema,
  complementSchema,
  districtSchema,
  citySchema,
  stateSchema,
} from '../../schemas/entity.schema';

const addressSchema = Joi.object({
  country: countrySchema,
  cep: cepSchema.required(),
  number: numberSchema.required(),
  publicPlace: publicPlaceSchema.required(),
  complement: complementSchema,
  district: districtSchema.required(),
  city: citySchema.required(),
  state: stateSchema.required(),
});

export default addressSchema;
