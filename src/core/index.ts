/**
 * Barkday's calculation engine.
 *
 * Pure, dependency-free and framework-agnostic — the React app in `src/ui` is
 * just one consumer. Nothing in here touches the DOM or reads the clock.
 */

export { calculateDogAge, calculateFromBirthDate, isSupportedAge, MAX_SUPPORTED_AGE } from './calculate'

export {
  BREEDS,
  BREED_GROUPS,
  blendBreeds,
  breedsInGroup,
  findBreed,
  popularBreeds,
  searchBreeds,
} from './breeds'

export {
  chartHumanAge,
  epigeneticHumanAge,
  naiveHumanAge,
  personalisedHumanAge,
} from './models'

export { baselineLifespan, estimateLifespan } from './lifespan'
export { classifyLifeStage, lifeStageDefinition, stageBoundaries } from './lifeStage'
export { buildRecommendations } from './recommendations'
export { buildProductSuggestions } from './products'
// The job quiz — entirely for fun, and firewalled from the evidence-based engine.
export {
  TRAITS,
  TRAIT_BY_ID,
  MAX_TRAITS,
  traitLabel,
  searchTraits,
  resolveTrait,
  GROUP_TRAITS,
  BREED_TRAIT_OVERRIDES,
  breedTraitIds,
  traitAffinity,
  suggestedTraitOrder,
  JOBS,
  JOB_BY_ID,
  matchJobs,
  pickJob,
  composeJobReport,
} from './jobs'
export type { Trait, Job, JobMatch, JobVerdict, JobReport } from './jobs'

export { composeDogReport } from './narrative'
export type { DogReport, Voice } from './narrative'
export { voiceFor } from './narrative'

export {
  buildBreedHealth,
  matchCondition,
  CONDITION_CATALOG,
  BODY_SYSTEM_LABELS,
  BODY_SYSTEM_ORDER,
} from './health'

export {
  chartBandFromSizeClass,
  chartBandFromWeight,
  isUsableWeight,
  lifeExpectancyForSizeClass,
  sizeClassFromWeight,
  sizeClassLabel,
} from './size'

export {
  DAYS_PER_YEAR,
  daysUntilBirthday,
  describeYears,
  nextBirthday,
  yearsBetween,
} from './age'

export {
  clamp,
  formatWeight,
  fromKilograms,
  KG_PER_LB,
  round,
  toKilograms,
  WEIGHT_UNIT_LABEL,
  weightUnitLabel,
} from './units'
export type { WeightUnit } from './units'

export { ALL_DOGS_LIFE_EXPECTANCY, SIZE_BANDS } from './constants'

// Barkday 2.0 — the in-depth report. Same engine underneath; far more questions on top.
export {
  buildCalendar,
  buildContext,
  CALENDAR_WHEN_LABELS,
  calculateDeep,
  composeDeepReport,
  DEEP_QUESTION_KEYS,
  DEEP_QUESTION_TOTAL,
  INSIGHT_LIBRARY,
  profileSignature,
  SOURCE_IDS,
  SOURCES,
  TOPIC_LABELS,
  TOPIC_ORDER,
} from './v2'
export type {
  CalendarItem,
  CalendarWhen,
  CarTravel,
  Climate,
  DeepProfile,
  DeepReport,
  DeepResult,
  DogOrigin,
  Enrichment,
  ExerciseType,
  FoodType,
  GrainFree,
  InsightKind,
  InsightSpec,
  JoinedAt,
  KnownCondition,
  MealsPerDay,
  MicrochipStatus,
  Mobility,
  ParasitePrevention,
  Readiness,
  RecentSign,
  ReportInsight,
  ReportSource,
  SleepQuality,
  SourceId,
  Supplement,
  TimeAlone,
  Topic,
  TopicGroup,
  TrainingApproach,
  TreatShare,
  VaccinationStatus,
  WaterSource,
  WeightTrend,
} from './v2'

export type {
  ActivityLevel,
  Anxiety,
  BodySystem,
  Breed,
  BreedHealthReport,
  ChartBand,
  ConditionInfo,
  ConditionSeverity,
  Confidence,
  DentalCare,
  DietQuality,
  DogAgeResult,
  DogProfile,
  HealthCallout,
  HealthConcern,
  HealthSystemGroup,
  LifeStageId,
  LifeStageInfo,
  LifespanEstimate,
  LifespanFactor,
  LivingEnvironment,
  ModelEstimate,
  NeuterStatus,
  OnsetStage,
  ProductSuggestion,
  Recommendation,
  Sex,
  SizeClass,
  VetCare,
} from './types'
