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

const serviceAddressSchema = Joi.object({
  serviceId: Joi.string().uuid().required(),
  country: countrySchema,
  cep: cepSchema.required(),
  number: numberSchema.required(),
  publicPlace: publicPlaceSchema.required(),
  complement: complementSchema,
  district: districtSchema.required(),
  city: citySchema.required(),
  state: stateSchema.required(),
});

export default serviceAddressSchema;
