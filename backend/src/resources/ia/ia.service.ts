import openai from '../../utils/openai';
import { getAll } from '../typeService/typeService.service';
import { BadGatewayError } from '../../errors/BadGatewayError';
import {
  ResumeSummaryResponseSchema,
  ResumeTitleResponseSchema,
  ServiceDescriptionResponseSchema,
  ResumeSkillsResponseSchema,
  ResumeExperienceResponseSchema,
} from './ia.schema';
import { getServiceDescriptionPrompt } from './prompts/service.prompts';
import {
  getResumeSkillsPrompt,
  getResumeSummaryPrompt,
  getResumeTitlePrompt,
  getResumeExperiencePrompt,
} from './prompts/resume.prompts';
import { getPublicUserCompletedServicesService } from '../service/service.service';
import { getMyExperiences } from '../professionalExperience/professionalExperience.service';

const DEFAULT_MAX_TOKENS = 900;
const RESUME_TEMPERATURE = 0.2;
const RESUME_MAX_TOKENS = 900;

function stripMarkdownCodeBlock(text: string): string {
  return text.replace(/^```(?:json)?\s*\n?/i, '').replace(/\n?```\s*$/i, '');
}

function parseAiJson(content: string) {
  try {
    return JSON.parse(content);
  } catch {
    return JSON.parse(stripMarkdownCodeBlock(content));
  }
}

export async function generateServiceDescriptionIa(
  text: string,
  maxTokens?: number
) {
  const typeServices = await getAll();

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: getServiceDescriptionPrompt(typeServices),
      },
      {
        role: 'user',
        content: text,
      },
    ],
    temperature: 0.2,
    max_tokens: maxTokens ?? DEFAULT_MAX_TOKENS,
  });

  const content = response.choices?.[0]?.message?.content;

  if (!content) throw new BadGatewayError('IA not return content.');

  const parsed = parseAiJson(content);

  const { error, value } = ServiceDescriptionResponseSchema.validate(parsed);

  if (error)
    throw new BadGatewayError('AI returned invalid structured content.');

  return value;
}

export async function generateResumeSummaryIa(userId: string) {
  const [services, experiences] = await Promise.all([
    getPublicUserCompletedServicesService(userId),
    getMyExperiences(userId),
  ]);

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: getResumeSummaryPrompt(services, experiences),
      },
    ],
    temperature: RESUME_TEMPERATURE,
    max_tokens: RESUME_MAX_TOKENS,
  });

  const content = response.choices?.[0]?.message?.content;

  if (!content) throw new BadGatewayError('IA not return content.');

  const parsed = parseAiJson(content);

  const { error, value } = ResumeSummaryResponseSchema.validate(parsed);

  if (error)
    throw new BadGatewayError('AI returned invalid structured content.');

  return value;
}

export async function generateResumeSkillsIa(userId: string) {
  const [services, experiences] = await Promise.all([
    getPublicUserCompletedServicesService(userId),
    getMyExperiences(userId),
  ]);

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: getResumeSkillsPrompt(services, experiences),
      },
    ],
    temperature: RESUME_TEMPERATURE,
    max_tokens: RESUME_MAX_TOKENS,
  });

  const content = response.choices?.[0]?.message?.content;

  if (!content) throw new BadGatewayError('IA not return content.');

  const parsed = parseAiJson(content);

  const { error, value } = ResumeSkillsResponseSchema.validate(parsed);

  if (error)
    throw new BadGatewayError('AI returned invalid structured content.');

  return value;
}

export async function generateResumeTitleIa(userId: string) {
  const [services, experiences] = await Promise.all([
    getPublicUserCompletedServicesService(userId),
    getMyExperiences(userId),
  ]);

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: getResumeTitlePrompt(services, experiences),
      },
    ],
    temperature: RESUME_TEMPERATURE,
    max_tokens: RESUME_MAX_TOKENS,
  });

  const content = response.choices?.[0]?.message?.content;

  if (!content) throw new BadGatewayError('IA not return content.');

  const parsed = parseAiJson(content);

  const { error, value } = ResumeTitleResponseSchema.validate(parsed);

  if (error)
    throw new BadGatewayError('AI returned invalid structured content.');

  return value;
}

export async function generateResumeExperienceIa(userId: string) {
  const [experiences, services] = await Promise.all([
    getMyExperiences(userId),
    getPublicUserCompletedServicesService(userId),
  ]);

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: getResumeExperiencePrompt(experiences, services),
      },
    ],
    temperature: RESUME_TEMPERATURE,
    max_tokens: RESUME_MAX_TOKENS,
  });

  const content = response.choices?.[0]?.message?.content;

  if (!content) throw new BadGatewayError('IA not return content.');

  const parsed = parseAiJson(content);

  const { error, value } = ResumeExperienceResponseSchema.validate(parsed);

  if (error)
    throw new BadGatewayError('AI returned invalid structured content.');

  return value;
}
