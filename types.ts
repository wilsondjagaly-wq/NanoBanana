export enum UserProfile {
  FREELANCER = "Freelance",
  SMALL_BUSINESS = "Gérant de PME",
  CONTENT_CREATOR = "Créateur de contenu",
  CORPORATE_PROFESSIONAL = "Professionnel en entreprise",
}

export enum TaskType {
  SUMMARIZE_DOCUMENT = "Résumer un document et extraire les actions",
  DRAFT_EMAIL = "Rédiger un e-mail professionnel",
  SOCIAL_MEDIA_POST = "Générer une publication pour les réseaux sociaux",
  BLOG_POST_IDEA = "Trouver des idées d'articles de blog",
  PRODUCT_DESCRIPTION = "Rédiger une description de produit",
}

export interface TaskInputData {
  taskType: TaskType;
  userProfile: UserProfile;
  inputText: string;
  fileContent: string | null;
}

export interface ActionItem {
  task: string;
  assignee: string | null;
  dueDate: string | null;
}

export interface TaskOutput {
  title: string;
  summary: string | null;
  actionItems: ActionItem[] | null;
  generatedContent: string;
  suggestions: string[];
}