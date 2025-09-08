// Importer la bibliothèque React
import React from 'react';

// Étape 1 : Définir une interface pour les props du composant Greeting
interface GreetingProps {
    name: string; // Le prop 'name' doit être de type string
}

// Étape 2 : Définir le composant Greeting en utilisant une fonction fléchée
const Greeting: React.FC<GreetingProps> = ({ name }) => {
    // Étape 3 : Retourner un élément JSX qui affiche un message de salutation
    return <div>Hello, {name}!</div>;
};

// Étape 4 : Exporter le composant Greeting pour pouvoir l'utiliser dans d'autres fichiers
export default Greeting;