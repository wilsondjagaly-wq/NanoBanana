import React from 'react';
import type { TaskOutput } from '../types';
import { ActionItem } from './ActionItem';
import { CopyIcon } from './icons/CopyIcon';

interface OutputDisplayProps {
  isLoading: boolean;
  error: string | null;
  output: TaskOutput | null;
  onSuggestionClick: (suggestion: string) => void;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
    <p className="mt-4 text-gray-600 font-medium">Nano Banana réfléchit...</p>
    <p className="text-sm text-gray-500">Génération de votre contenu, veuillez patienter.</p>
  </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
  <div className="flex items-center justify-center h-full">
    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md" role="alert">
      <strong className="font-bold">Erreur : </strong>
      <span className="block sm:inline">{message}</span>
    </div>
  </div>
);

const CopyButton: React.FC<{ textToCopy: string }> = ({ textToCopy }) => {
    const [copied, setCopied] = React.useState(false);
    const handleCopy = () => {
        navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    return (
        <button onClick={handleCopy} className="absolute top-2 right-2 p-1.5 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-600 transition">
            <CopyIcon className="h-4 w-4" />
            <span className="sr-only">{copied ? 'Copié !' : 'Copier dans le presse-papiers'}</span>
        </button>
    );
};

const GeneratedContent: React.FC<{ content: string }> = ({ content }) => {
    const lines = content.trim().split('\n');
    const separatorIndex = lines.findIndex(line => line.match(/^[|:-\s]+$/) && line.includes('---'));

    // Vérifie s'il s'agit d'un tableau markdown valide (en-tête, séparateur, au moins une ligne)
    if (separatorIndex > 0 && separatorIndex < lines.length) {
        const headerLine = lines[separatorIndex - 1];
        let headers = headerLine.split('|').map(h => h.trim());

        const rowLines = lines.slice(separatorIndex + 1);
        let rows = rowLines
            .filter(line => line.includes('|')) // S'assurer que la ligne fait partie du tableau
            .map(line => {
                const cells = line.split('|').map(cell => cell.trim());
                if (line.trim().startsWith('|')) cells.shift();
                if (line.trim().endsWith('|')) cells.pop();
                return cells;
            });
        
        if (headerLine.trim().startsWith('|')) headers.shift();
        if (headerLine.trim().endsWith('|')) headers.pop();

        if (headers.length > 0) {
            return (
                <div className="overflow-x-auto border border-gray-200 rounded-lg">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                {headers.map((header, index) => (
                                    <th key={index} scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        {header}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {rows.map((row, rowIndex) => (
                                <tr key={rowIndex} className="hover:bg-gray-50">
                                    {row.map((cell, cellIndex) => (
                                        <td key={cellIndex} className="px-6 py-4 whitespace-pre-wrap text-sm text-gray-700">
                                            {cell}
                                        </td>
                                    ))}
                                    {/* Compléter les lignes plus courtes que l'en-tête */}
                                    {row.length < headers.length && Array.from({ length: headers.length - row.length }).map((_, i) => (
                                        <td key={`pad-${i}`} className="px-6 py-4"></td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
        }
    }
    
    // Fallback pour le contenu non tabulaire
    return (
        <pre className="text-gray-700 bg-gray-50 p-4 rounded-md whitespace-pre-wrap font-sans text-sm leading-relaxed">
            {content}
        </pre>
    );
};


export const OutputDisplay: React.FC<OutputDisplayProps> = ({ isLoading, error, output, onSuggestionClick }) => {
  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorDisplay message={error} />;
  }

  if (!output) {
    return null;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800">{output.title}</h2>

      {output.summary && (
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Résumé</h3>
          <p className="text-gray-600 bg-gray-50 p-4 rounded-md">{output.summary}</p>
        </div>
      )}

      {output.actionItems && output.actionItems.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Actions à entreprendre</h3>
          <div className="space-y-3">
            {output.actionItems.map((item, index) => (
              <ActionItem key={index} item={item} />
            ))}
          </div>
        </div>
      )}

      <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Contenu généré</h3>
          <div className="relative">
              <GeneratedContent content={output.generatedContent} />
              <CopyButton textToCopy={output.generatedContent} />
          </div>
      </div>


      {output.suggestions && output.suggestions.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Prochaines étapes suggérées</h3>
          <div className="flex flex-wrap gap-2">
            {output.suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => onSuggestionClick(suggestion)}
                className="px-3 py-1.5 bg-yellow-100 text-yellow-800 text-sm font-medium rounded-full hover:bg-yellow-200 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};