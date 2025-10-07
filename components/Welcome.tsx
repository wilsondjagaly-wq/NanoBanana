import React from 'react';
import { BananaIcon } from './icons/BananaIcon';
import { TaskType } from '../types';

const Feature: React.FC<{ title: string, description: string }> = ({ title, description }) => (
    <div className="bg-gray-100 p-4 rounded-lg">
        <h4 className="font-semibold text-gray-800">{title}</h4>
        <p className="text-sm text-gray-600">{description}</p>
    </div>
);

export const Welcome: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <BananaIcon className="h-16 w-16 text-yellow-400 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800">Bienvenue sur Nano Banana</h2>
            <p className="mt-2 text-gray-600 max-w-md">Votre partenaire de productivité alimenté par l'IA. Définissez votre tâche, fournissez le contexte, et laissez-moi faire le reste.</p>
            <div className="mt-8 text-left w-full max-w-md space-y-3">
                <Feature title={TaskType.SUMMARIZE_DOCUMENT} description="Transformez de longs rapports ou notes de réunion en résumés concis avec des actions claires." />
                <Feature title={TaskType.DRAFT_EMAIL} description="Créez des e-mails professionnels pour toute situation, des suivis clients aux annonces d'équipe." />
                <Feature title={TaskType.SOCIAL_MEDIA_POST} description="Générez du contenu engageant pour vos réseaux sociaux, adapté à la voix de votre marque." />
            </div>
        </div>
    );
};