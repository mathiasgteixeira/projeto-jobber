import { Request, Response } from 'express';
import {
  createServiceService,
  deleteServiceByIdService,
  getAllServicesService,
  getMyServicesService,
  getPublicUserCompletedServicesService,
  getServiceByIdService,
  getServicesByTypeService,
  updateServiceByIdService,
  confirmFinishServiceByIdService,
} from './service.service';
import {
  getMyServicesMetricsService,
  getPublicUserServicesMetricsService,
} from './service-metrics.service';
import { StatusCodes } from 'http-status-codes';
import { ApiResponse } from '../../types/ApiResponse';
import { ListServiceFiltersDTO } from './service.dto';
import { ErrorEnum } from '../../enums/error.enum';

export const createServiceController = async (req: Request, res: Response) => {
  const body = req.body;
  if (body == null || typeof body !== 'object') {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json(
        ApiResponse.error(
          ErrorEnum.BAD_REQUEST,
          'Corpo da requisição inválido ou ausente.'
        )
      );
  }
  const creatorId = req.session?.userId;
  if (!creatorId) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json(
        ApiResponse.error(
          ErrorEnum.UNAUTHORIZED,
          'Usuário não autenticado. Faça login para publicar um serviço.'
        )
      );
  }
  const service = await createServiceService({ ...body, creatorId });

  res
    .status(StatusCodes.CREATED)
    .json(ApiResponse.success(service, 'Service created successfully'));
};

export const getMyServicesMetricsController = async (
  req: Request,
  res: Response
) => {
  const userId = req.session?.userId;
  if (!userId) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json(
        ApiResponse.error(
          ErrorEnum.UNAUTHORIZED,
          'Usuário não autenticado. Faça login para continuar.'
        )
      );
  }
  try {
    const metrics = await getMyServicesMetricsService(userId);
    return res
      .status(StatusCodes.OK)
      .json(ApiResponse.success(metrics, 'Metrics retrieved successfully'));
  } catch (err) {
    console.error('[getMyServicesMetricsController]', err);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json(
        ApiResponse.error(
          ErrorEnum.INTERNAL_SERVER_ERROR,
          'Erro ao obter métricas. Tente novamente mais tarde.'
        )
      );
  }
};

export const getPublicUserServicesMetricsController = async (
  req: Request,
  res: Response
) => {
  const { userId } = req.params;
  const metrics = await getPublicUserServicesMetricsService(userId as string);
  return res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(metrics, 'User services metrics retrieved'));
};

export const getPublicUserCompletedServicesController = async (
  req: Request,
  res: Response
) => {
  const { userId } = req.params;
  const services = await getPublicUserCompletedServicesService(
    userId as string
  );
  return res
    .status(StatusCodes.OK)
    .json(
      ApiResponse.success(
        services,
        'Public user completed services retrieved successfully'
      )
    );
};

export const getMyServicesController = async (req: Request, res: Response) => {
  const { userId } = req.session;
  const services = await getMyServicesService(userId as string);

  return res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(services, 'My services retrieved successfully'));
};

export const getAllServicesController = async (req: Request, res: Response) => {
  const filters = req.validated!.query as ListServiceFiltersDTO;

  const services = await getAllServicesService(filters);

  return res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(services, 'Services retrieved successfully'));
};

export const getServiceByIdController = async (req: Request, res: Response) => {
  const { id } = req.params;

  const service = await getServiceByIdService(id as string);

  return res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(service, 'Service retrieved successfully'));
};

export const updateServiceByIdController = async (
  req: Request,
  res: Response
) => {
  const { id } = req.params;
  const { userId } = req.session;

  const updatedService = await updateServiceByIdService(
    id as string,
    userId as string,
    req.body
  );

  return res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(updatedService, 'Service updated successfully'));
};

export const deleteServiceByIdController = async (
  req: Request,
  res: Response
) => {
  const { id } = req.params;
  const { userId } = req.session;

  await deleteServiceByIdService(id as string, userId as string);

  return res.status(StatusCodes.NO_CONTENT).send();
};

export const getServicesByTypeController = async (
  req: Request,
  res: Response
) => {
  const { type } = req.params;
  const services = await getServicesByTypeService(type as string);
  return res.status(StatusCodes.OK).json(services);
};

export const confirmFinishServiceByIdController = async (
  req: Request,
  res: Response
) => {
  const { id } = req.params;
  const userId = req.session?.userId;

  if (!userId) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json(
        ApiResponse.error(ErrorEnum.UNAUTHORIZED, 'Usuário não autenticado.')
      );
  }

  const updatedService = await confirmFinishServiceByIdService({
    serviceId: id as string,
    userId: String(userId),
  });

  return res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(updatedService, 'Service finish confirmed'));
};
