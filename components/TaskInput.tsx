import React, { useState, useCallback } from 'react';
import { USER_PROFILES, TASK_TYPES } from '../constants';
import type { TaskInputData, TaskType, UserProfile } from '../types';
import { UploadIcon } from './icons/UploadIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface TaskInputProps {
  onSubmit: (data: TaskInputData) => void;
  isLoading: boolean;
}

export const TaskInput: React.FC<TaskInputProps> = ({ onSubmit, isLoading }) => {
  const [taskType, setTaskType] = useState<TaskType>(TASK_TYPES[0]);
  const [userProfile, setUserProfile] = useState<UserProfile>(USER_PROFILES[0]);
  const [inputText, setInputText] = useState<string>('');
  const [fileContent, setFileContent] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setFileContent(text);
      };
      reader.readAsText(file);
    }
  }, []);
  
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!inputText && !fileContent) {
      alert("Veuillez fournir un texte ou télécharger un fichier.");
      return;
    }
    onSubmit({ taskType, userProfile, inputText, fileContent });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-700">1. Définissez votre tâche</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="taskType" className="block text-sm font-medium text-gray-600 mb-1">
            Je veux...
          </label>
          <select
            id="taskType"
            value={taskType}
            onChange={(e) => setTaskType(e.target.value as TaskType)}
            className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500"
          >
            {TASK_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="userProfile" className="block text-sm font-medium text-gray-600 mb-1">
            Je suis un(e)...
          </label>
          <select
            id="userProfile"
            value={userProfile}
            onChange={(e) => setUserProfile(e.target.value as UserProfile)}
            className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500"
          >
            {USER_PROFILES.map((profile) => (
              <option key={profile} value={profile}>{profile}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div>
        <h2 className="text-xl font-semibold text-gray-700 mt-6">2. Fournissez le contexte</h2>
        <div className="mt-4">
            <label htmlFor="inputText" className="block text-sm font-medium text-gray-600 mb-1">
                Vos instructions
            </label>
            <textarea
                id="inputText"
                rows={5}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ex : Rédiger un e-mail de suivi à Jean Dupont concernant la proposition de projet dont nous avons discuté hier. Mentionnez nos nouveaux tarifs et une date limite à vendredi prochain."
                className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500"
            />
        </div>
        
        <div className="mt-4 text-center text-sm text-gray-500">OU</div>

        <div className="mt-4">
            <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-yellow-600 hover:text-yellow-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-yellow-500">
                <div className="flex items-center justify-center w-full px-6 py-4 border-2 border-gray-300 border-dashed rounded-md">
                    <UploadIcon className="h-6 w-6 text-gray-400 mr-2" />
                    <span>Télécharger un document</span>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".txt,.md,.text" />
                </div>
            </label>
            {fileName && <p className="text-sm text-gray-500 mt-2 text-center">Téléchargé : {fileName}</p>}
        </div>
      </div>
      
      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-yellow-500 hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            <span>Génération en cours...</span>
          </>
        ) : (
          <>
            <SparklesIcon className="h-5 w-5" />
            <span>Générer</span>
          </>
        )}
      </button>
    </form>
  );
};