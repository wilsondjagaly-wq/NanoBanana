
import { UserProfile, TaskType } from './types';

export const USER_PROFILES: UserProfile[] = [
  UserProfile.FREELANCER,
  UserProfile.SMALL_BUSINESS,
  UserProfile.CONTENT_CREATOR,
  UserProfile.CORPORATE_PROFESSIONAL,
];

export const TASK_TYPES: TaskType[] = [
  TaskType.SUMMARIZE_DOCUMENT,
  TaskType.DRAFT_EMAIL,
  TaskType.SOCIAL_MEDIA_POST,
  TaskType.BLOG_POST_IDEA,
  TaskType.PRODUCT_DESCRIPTION,
];
