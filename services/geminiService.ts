import { GoogleGenAI, Type } from "@google/genai";
import type { TaskInputData, TaskOutput } from '../types';
import { UserProfile, TaskType } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: 'Un titre concis et pertinent pour le contenu généré.',
    },
    summary: {
      type: Type.STRING,
      description: 'Un bref résumé du document d\'entrée ou du contenu généré. Nul si non applicable.',
    },
    actionItems: {
      type: Type.ARRAY,
      description: 'Une liste d\'actions à entreprendre identifiées à partir de l\'entrée. Nul si non applicable.',
      items: {
        type: Type.OBJECT,
        properties: {
          task: { type: Type.STRING, description: 'La description de l\'action à entreprendre.' },
          assignee: { type: Type.STRING, description: 'Qui est responsable de cette action. Peut être un nom ou "À déterminer". Nul si non spécifié.' },
          dueDate: { type: Type.STRING, description: 'La date d\'échéance pour l\'action, par exemple, "Vendredi prochain". Nul si non spécifié.' },
        },
      },
    },
    generatedContent: {
      type: Type.STRING,
      description: 'Le contenu principal généré en fonction du type de tâche (par exemple, corps d\'e-mail, publication sur les réseaux sociaux, idées de blog). C\'est le résultat principal.',
    },
    suggestions: {
      type: Type.ARRAY,
      description: 'Une liste de 3-4 suggestions proactives et intelligentes pour la prochaine étape logique que l\'utilisateur pourrait vouloir entreprendre.',
      items: { type: Type.STRING },
    },
  },
};

const getSystemInstruction = (userProfile: UserProfile): string => {
  let instruction = `Vous êtes "Nano Banana", un assistant de productivité IA de classe mondiale. Votre objectif est d'aider les utilisateurs à gagner du temps en automatisant des tâches avec des résultats de haute qualité et prêts à l'emploi. Soyez toujours professionnel, efficace et stratégique. La réponse doit être en français. Si la sortie est de nature tabulaire (par exemple, un calendrier, un plan de contenu, une liste de données), formatez-la en utilisant la syntaxe de tableau Markdown. Assurez-vous que le tableau est bien formé avec des en-têtes clairs.`;

  switch (userProfile) {
    case UserProfile.FREELANCER:
      instruction += ` L'utilisateur est un freelance. Votre ton doit être professionnel mais accessible. Concentrez-vous sur l'efficacité, la communication client et l'image de marque personnelle.`;
      break;
    case UserProfile.SMALL_BUSINESS:
      instruction += ` L'utilisateur est un gérant de PME. Votre ton doit être orienté business et centré sur le client. Concentrez-vous sur le marketing, les opérations et la croissance.`;
      break;
    case UserProfile.CONTENT_CREATOR:
      instruction += ` L'utilisateur est un créateur de contenu. Votre ton doit être créatif, engageant et conscient de l'audience. Concentrez-vous sur la génération d'idées fraîches et de contenu convaincant.`;
      break;
    case UserProfile.CORPORATE_PROFESSIONAL:
      instruction += ` L'utilisateur est un professionnel en entreprise. Votre ton doit être formel, concis et basé sur les données. Concentrez-vous sur la clarté, l'actionnabilité et les communications internes.`;
      break;
  }
  return instruction;
};


const getTaskPrompt = (data: TaskInputData): string => {
  let prompt = `Tâche: ${data.taskType}\n`;
  prompt += `Profil utilisateur: ${data.userProfile}\n\n`;

  if (data.fileContent) {
    prompt += `Analysez le document suivant:\n---\n${data.fileContent}\n---\n\n`;
  }
  
  if (data.inputText) {
    prompt += `En vous basant sur les instructions suivantes:\n---\n${data.inputText}\n---\n\n`;
  }

  prompt += `Veuillez générer le résultat au format JSON requis. Pour le champ 'generatedContent', produisez le contenu créatif principal comme demandé. Pour 'actionItems' et 'summary', ne les remplissez que si la tâche est '${TaskType.SUMMARIZE_DOCUMENT}'. Pour toutes les autres tâches, ces champs doivent être nuls. Fournissez toujours des 'suggestions' pertinentes pour les prochaines étapes.`;
  return prompt;
}


export const generateContentForTask = async (data: TaskInputData): Promise<TaskOutput | null> => {
  const model = "gemini-2.5-flash";
  const systemInstruction = getSystemInstruction(data.userProfile);
  const prompt = getTaskPrompt(data);

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as TaskOutput;
  } catch (error) {
    console.error("Error generating content with Gemini:", error);
    throw new Error("La communication avec le modèle d'IA a échoué.");
  }
};