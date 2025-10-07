import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { TaskInput } from './components/TaskInput';
import { OutputDisplay } from './components/OutputDisplay';
import { generateContentForTask } from './services/geminiService';
import type { TaskType, UserProfile, TaskOutput, TaskInputData } from './types';
import { Welcome } from './components/Welcome';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<TaskOutput | null>(null);
  const [currentTask, setCurrentTask] = useState<{taskType: TaskType, userProfile: UserProfile} | null>(null);

  const handleTaskSubmit = useCallback(async (data: TaskInputData) => {
    setIsLoading(true);
    setError(null);
    setOutput(null);
    setCurrentTask({ taskType: data.taskType, userProfile: data.userProfile });

    try {
      const result = await generateContentForTask(data);
      if (result) {
        setOutput(result);
      } else {
        setError('La génération de contenu a échoué. Le résultat était vide.');
      }
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(`Une erreur est survenue : ${e.message}`);
      } else {
        setError('Une erreur inconnue est survenue.');
      }
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSuggestion = useCallback((suggestion: string) => {
     if (!currentTask) return;
     const newTaskData: TaskInputData = {
         inputText: suggestion,
         fileContent: null,
         taskType: currentTask.taskType,
         userProfile: currentTask.userProfile,
     };
     handleTaskSubmit(newTaskData);
  }, [currentTask, handleTaskSubmit]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <TaskInput onSubmit={handleTaskSubmit} isLoading={isLoading} />
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 min-h-[400px]">
            {isLoading || error || output ? (
              <OutputDisplay
                isLoading={isLoading}
                error={error}
                output={output}
                onSuggestionClick={handleSuggestion}
              />
            ) : (
              <Welcome />
            )}
          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm mt-8">
        <p>&copy; {new Date().getFullYear()} Nano Banana. Tous droits réservés.</p>
      </footer>
    </div>
  );
};

export default App;