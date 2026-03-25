import { fakerPT_BR as faker, type SexType } from '@faker-js/faker';
import {
  Address,
  CandidatureStatus,
  Review,
  ReviewRole,
  ReviewTag,
  Service,
  StatusType,
  TypeService,
  User,
  type Prisma,
} from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';
import bcrypt from 'bcryptjs';
import {
  AddressSeederOptions,
  CandidatureSeederOptions,
  ProfessionalExperienceSeederOptions,
  ReviewSeederOptions,
  ServiceAddressSeederOptions,
  ServiceSeederOptions,
  UserSeederOptions,
} from './options';
import { RatingStrategy } from './strategy';

const seedNumber = Number(process.env.DATABASE_SEED_NUMBER) || 5;
faker.seed(seedNumber);

interface EntitySeeder<T> {
  readonly count: number;
  readonly data: T[];
}

export class UserSeeder implements EntitySeeder<Prisma.UserCreateManyInput> {
  protected _data: Prisma.UserCreateManyInput[] = [];
  private readonly hashedPassword: string;

  constructor(
    public count: number,
    private options: UserSeederOptions
  ) {
    const saltRounds = Number(process.env.SALT_ROUNDS) || 10;
    this.hashedPassword = bcrypt.hashSync(
      this.options.defaultPassword,
      saltRounds
    );
    this.generateData();
  }

  private generateData(): void {
    this._data = Array.from({ length: this.count }).map(() => {
      const sexType = faker.person.sexType();

      const firstName = faker.person.firstName(sexType);
      const middleName = faker.person.middleName(sexType);
      const lastName = faker.person.lastName(sexType);

      return {
        name: `${firstName} ${middleName} ${lastName}`,
        cpf: faker.string.numeric({ length: 11 }),
        email: faker.internet.email({ firstName, lastName }),
        password: this.hashedPassword,
        phone: this.normalizePhone(faker.phone.number({ style: 'national' })),
        birthDate: faker.date.birthdate(),
        avatarUrl: this.genAvatarURL(sexType),
        type: this.options.userType,
      };
    });
  }

  private normalizePhone(phone: string) {
    return phone.replace(/[-()\s]/g, '');
  }

  private genAvatarURL(sexType: SexType): string | null {
    return faker.datatype.boolean(this.options.hasAvatarProbability)
      ? faker.image.personPortrait({ sex: sexType })
      : null;
  }

  get data(): Prisma.UserCreateManyInput[] {
    return this._data;
  }
}

export class ProfessionalExperienceSeeder implements EntitySeeder<Prisma.ProfessionalExperienceCreateManyInput> {
  protected _data: Prisma.ProfessionalExperienceCreateManyInput[] = [];

  constructor(
    private users: User[],
    private options: ProfessionalExperienceSeederOptions
  ) {
    this.generateData();
  }

  private genExperienceCount(): number {
    return faker.helpers.rangeToNumber({
      min: 0,
      max: this.options.maxPerUser,
    });
  }

  private generateData(): void {
    const now = new Date();
    this.users.forEach(({ id, birthDate }) => {
      const experienceCount = this.genExperienceCount();
      if (experienceCount === 0) return;

      const adultDate = new Date(birthDate);
      adultDate.setFullYear(adultDate.getFullYear() + 18);

      // Generate chronologically sorted startDate and endDates
      const dates = faker.date.betweens({
        from: adultDate,
        to: now,
        count: experienceCount * 2,
      });

      for (let i = 0; i < dates.length; i += 2) {
        const startDate = dates[i];
        const endDate = dates[i + 1];

        const isLast = i === dates.length - 2;
        const isCurrent =
          isLast &&
          faker.datatype.boolean(
            this.options.latestExperienceCurrentProbability
          );

        const entry: Prisma.ProfessionalExperienceCreateManyInput = {
          userId: id,
          company: faker.company.name(),
          location: faker.datatype.boolean(0.75) ? faker.location.city() : null,
          position: faker.person.jobType(),
          description: faker.datatype.boolean(0.65)
            ? faker.lorem.sentence()
            : null,
          startDate,
          isCurrent,
          endDate: isCurrent ? null : endDate,
        };

        this._data.push(entry);
      }
    });
  }

  get count(): number {
    return this._data.length;
  }

  get data(): Prisma.ProfessionalExperienceCreateManyInput[] {
    return this._data;
  }
}

export class AddressSeeder implements EntitySeeder<Prisma.AddressCreateManyInput> {
  protected _data: Prisma.AddressCreateManyInput[] = [];

  constructor(
    public count: number,
    private users: User[],
    private options: AddressSeederOptions
  ) {
    this.generateData();
  }

  private genComplement(): string | null {
    if (faker.datatype.boolean(this.options.hasComplementProbability))
      return faker.location.secondaryAddress();
    return null;
  }

  private generateData(): void {
    this._data = Array.from({ length: this.count }).map(() => ({
      country: 'Brasil',
      cep: faker.location.zipCode('########'),
      number: Number(faker.location.buildingNumber()),
      publicPlace: faker.location.street(),
      district: faker.location.cardinalDirection(),
      city: faker.location.city(),
      state: faker.location.state({ abbreviated: true }),
      complement: this.genComplement(),
      userId: faker.helpers.arrayElement(this.users).id!,
    }));
  }

  get data(): Prisma.AddressCreateManyInput[] {
    return this._data;
  }
}

export class ServiceSeeder implements EntitySeeder<Prisma.ServiceCreateManyInput> {
  protected _data: Prisma.ServiceCreateManyInput[] = [];

  constructor(
    public count: number,
    private users: User[],
    private typeServices: TypeService[],
    private options: ServiceSeederOptions
  ) {
    this.generateData();
  }

  private genEndDate(startDate: Date): Date | null {
    const hasEndDate = faker.datatype.boolean(
      this.options.hasEndDateProbability
    );
    if (!hasEndDate) return null;

    return faker.date.soon({
      refDate: startDate,
      days: faker.number.int({ min: 1, max: 90 }),
    });
  }

  private genSelectedUserId(
    status: StatusType,
    creatorId: string
  ): string | null {
    if (status === StatusType.OPEN) return null;

    const possibleUsers = this.users.filter((u) => u.id !== creatorId);
    return faker.helpers.arrayElement(possibleUsers).id!;
  }

  private genFinishDates(status: StatusType): {
    jobberFinishedAt: Date | null;
    contractorFinishedAt: Date | null;
    completedAt: Date | null;
  } {
    const baseDate = faker.date.recent({ days: 30 });
    if (status === StatusType.OPEN || status === StatusType.IN_PROGRESS) {
      return {
        jobberFinishedAt: null,
        contractorFinishedAt: null,
        completedAt: null,
      };
    }
    if (status === StatusType.WAITING_APPROVAL) {
      return {
        jobberFinishedAt: baseDate,
        contractorFinishedAt: null,
        completedAt: null,
      };
    }
    const jobberFinishedAt = baseDate;
    const contractorFinishedAt = faker.date.soon({
      days: 3,
      refDate: jobberFinishedAt,
    });
    return {
      jobberFinishedAt,
      contractorFinishedAt,
      completedAt: contractorFinishedAt,
    };
  }

  private generateData(): void {
    this._data = Array.from({ length: this.count }).map(() => {
      const startDate = faker.date.soon();
      const creatorId = faker.helpers.arrayElement(this.users).id!;
      const status = faker.helpers.arrayElement(Object.values(StatusType));
      const finishDates = this.genFinishDates(status);

      return {
        title: faker.company.catchPhrase(),
        description: faker.company.buzzPhrase(),
        status,
        price: new Decimal(faker.commerce.price({ dec: 2 })),
        startDate,
        endDate: this.genEndDate(startDate),
        typeServiceId: faker.helpers.arrayElement(this.typeServices).id!,
        isRemote: faker.datatype.boolean(this.options.isRemoteProbability),
        creatorId,
        selectedUserId: this.genSelectedUserId(status, creatorId),
        jobberFinishedAt: finishDates.jobberFinishedAt,
        contractorFinishedAt: finishDates.contractorFinishedAt,
        completedAt: finishDates.completedAt,
      };
    });

    const minCompleted = this.options.minCompletedCount ?? 0;
    if (minCompleted > 0) {
      const completed = this._data.filter(
        (s) => s.status === StatusType.COMPLETED
      );
      const toConvert = minCompleted - completed.length;
      if (toConvert > 0) {
        const notCompleted = this._data.filter(
          (s) => s.status !== StatusType.COMPLETED
        );
        const toComplete = notCompleted.slice(0, toConvert);
        for (const entry of toComplete) {
          entry.status = StatusType.COMPLETED;
          if (!entry.selectedUserId) {
            entry.selectedUserId = this.genSelectedUserId(
              StatusType.COMPLETED,
              entry.creatorId
            );
          }
          const finishDates = this.genFinishDates(StatusType.COMPLETED);
          entry.jobberFinishedAt = finishDates.jobberFinishedAt;
          entry.contractorFinishedAt = finishDates.contractorFinishedAt;
          entry.completedAt = finishDates.completedAt;
        }
      }
    }
  }

  get data(): Prisma.ServiceCreateManyInput[] {
    return this._data;
  }
}

export class ServiceAddressSeeder {
  protected _data: Prisma.ServiceAddressCreateManyInput[] = [];

  constructor(
    private services: Service[],
    private addresses: Address[],
    private options: ServiceAddressSeederOptions
  ) {
    this.generateData();
  }

  private getUserAddress(userId: string): Address | undefined {
    return this.addresses.find((address) => address.userId === userId);
  }

  private willUseUserAddress(): boolean {
    return faker.datatype.boolean(this.options.useUserAddressProbability);
  }

  private generateData(): void {
    this._data = [];
    for (const service of this.services) {
      let serviceAddress: Prisma.ServiceAddressCreateManyInput | null = null;

      if (!service.isRemote) {
        const userAddress = this.getUserAddress(service.creatorId);

        if (userAddress && this.willUseUserAddress()) {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { userId, ...addressData } = userAddress;
          serviceAddress = { ...addressData, serviceId: service.id };
        } else
          serviceAddress = {
            country: 'Brasil',
            cep: faker.location.zipCode('########'),
            number: Number(faker.location.buildingNumber()),
            publicPlace: faker.location.street(),
            complement: faker.datatype.boolean()
              ? faker.location.secondaryAddress()
              : null,
            district: faker.location.cardinalDirection(),
            city: faker.location.city(),
            state: faker.location.state({ abbreviated: true }),
            serviceId: service.id,
          };
      }

      if (serviceAddress) this._data.push(serviceAddress);
    }
  }

  get data(): Prisma.ServiceAddressCreateManyInput[] {
    return this._data;
  }
}

export class CandidatureSeeder implements EntitySeeder<Prisma.CandidatureCreateManyInput> {
  protected _data: Prisma.CandidatureCreateManyInput[] = [];

  constructor(
    public count: number,
    private users: User[],
    private services: Service[],
    private options: CandidatureSeederOptions
  ) {
    this.generateData();
  }

  private genProposedCompletionDate(
    serviceStartDate: Date,
    serviceEndDate: Date | null
  ): Date {
    if (serviceEndDate) {
      return faker.date.between({ from: serviceStartDate, to: serviceEndDate });
    }
    return faker.date.soon({ days: 90, refDate: serviceStartDate });
  }

  private generateData(): void {
    this._data = [];

    for (let i = 0; i < this.count; i++) {
      const user = faker.helpers.arrayElement(this.users);

      const serviceList = faker.helpers.arrayElements(
        this.services,
        faker.number.int({ min: 0, max: this.options.maxPerUser })
      );

      for (const service of serviceList) {
        if (user.id === service.creatorId) continue;

        this._data.push({
          serviceId: service.id,
          userId: user.id,
          proposedPrice: Number(faker.commerce.price({ dec: 2 })),
          proposedCompletionDate: this.genProposedCompletionDate(
            service.startDate,
            service.endDate
          ),
          status: faker.helpers.objectValue(CandidatureStatus),
        });
      }
    }
  }

  get data(): Prisma.CandidatureCreateManyInput[] {
    return this._data;
  }
}

// We use ReviewCreateInput (not ReviewCreateManyInput) because createMany
// does not support relational writes (e.g. implicit many-to-many tags).
// This allows reviews and their tags to be seeded in a single step.
export class ReviewSeeder implements EntitySeeder<Prisma.ReviewCreateInput> {
  protected _data: Prisma.ReviewCreateInput[] = [];

  constructor(
    private services: Service[],
    private tags: ReviewTag[],
    private options: ReviewSeederOptions
  ) {
    this.generateData();
  }

  get count(): number {
    return this._data.length;
  }

  private getRandomtags(role: Exclude<ReviewRole, 'NEUTRAL'>): ReviewTag[] {
    const tags = this.tags.filter(
      (tag) => tag.role === role || tag.role === 'NEUTRAL'
    );

    return faker.helpers.arrayElements(tags, {
      min: 1,
      max: this.options.maxTagsPerReview,
    });
  }

  private genStars(): number {
    return faker.helpers.rangeToNumber({ min: 1, max: 5 });
  }

  private getCompletedServices(): Service[] {
    return this.services.filter(
      (service: Service) => service.status === StatusType.COMPLETED
    );
  }

  private generateData(): void {
    this._data = [];

    this.getCompletedServices().forEach((service) => {
      const { creatorId, selectedUserId, id } = service;
      if (!selectedUserId) return;

      const reviewerIds = [creatorId, selectedUserId];

      reviewerIds.forEach((reviewerId) => {
        const role = reviewerId === creatorId ? 'CONTRACTOR' : 'JOBBER';
        const stars = this.genStars();
        const tags = this.getRandomtags(role);
        this._data.push({
          stars,
          reviewer: { connect: { id: reviewerId } },
          service: { connect: { id } },
          tags: { connect: tags.map((tag) => ({ id: tag.id })) },
        });
      });
    });
  }

  get data(): Prisma.ReviewCreateInput[] {
    return this._data;
  }
}

export class RatingSeeder implements EntitySeeder<Prisma.UserUpdateInput> {
  protected _data: Prisma.UserUpdateInput[] = [];

  constructor(
    private users: User[],
    private services: Service[],
    private reviews: Review[],
    private strategy: RatingStrategy
  ) {
    this.generateData();
  }

  get count(): number {
    return this._data.length;
  }

  private generateData(): void {
    this._data = [];

    const byReviewee = new Map<string, { sumStars: number; count: number }>();

    for (const { stars, serviceId, reviewerId } of this.reviews) {
      const service = this.services.find((s) => s.id === serviceId);
      if (!service?.selectedUserId) continue;

      const revieweeId =
        reviewerId === service.creatorId
          ? service.selectedUserId
          : service.creatorId;

      const cur = byReviewee.get(revieweeId);
      if (cur) {
        cur.sumStars += stars;
        cur.count += 1;
      } else {
        byReviewee.set(revieweeId, { sumStars: stars, count: 1 });
      }
    }

    const roundOneDecimal = (n: number) => Math.round(n * 10) / 10;

    const withReviews = Array.from(byReviewee.entries()).map(
      ([userId, { sumStars, count }]) => ({
        id: userId,
        avg_rating: new Decimal(roundOneDecimal(sumStars / count)),
        rating_count: count,
      })
    );

    const withReviewsIds = new Set(withReviews.map((u) => u.id));
    const withoutReviews = this.users
      .filter((u) => !withReviewsIds.has(u.id))
      .map((u) => ({
        id: u.id,
        avg_rating: new Decimal(0),
        rating_count: 0,
      }));

    this._data = [...withReviews, ...withoutReviews];
  }

  get data(): Prisma.UserUpdateInput[] {
    return this._data;
  }
}
