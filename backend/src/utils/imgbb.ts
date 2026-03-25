import { BadGatewayError } from '../errors/BadGatewayError';

const IMGBB_UPLOAD_URL = 'https://api.imgbb.com/1/upload';

interface ImgBBData {
  url: string;
  display_url: string;
  delete_url?: string;
}
export interface ImgBBResponse {
  data: ImgBBData;
}

export async function uploadImageToImgBB(
  apiKey: string,
  imageBuffer: Buffer
): Promise<string> {
  const base64 = imageBuffer.toString('base64');

  const formData = new URLSearchParams();
  formData.set('key', apiKey);
  formData.set('image', base64);

  const response = await fetch(`${IMGBB_UPLOAD_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: formData.toString(),
  });

  const json = (await response.json()) as ImgBBResponse & {
    error?: { message?: string };
  };

  if (!response.ok || json.error) {
    const message =
      json.error?.message ?? 'Falha ao enviar imagem para o serviço externo.';
    throw new BadGatewayError(message);
  }

  if (!json.data?.url) {
    throw new BadGatewayError('Resposta do serviço de imagens sem URL.');
  }

  return json.data.url;
}
