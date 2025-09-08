// Importer les modules nécessaires de React
import { Component, type JSX } from 'react';

// Étape 1 : Définir l'interface pour l'état du composant Counter
interface CounterState {
    count: number; // L'état 'count' doit être de type number
}

// Étape 2 : Définir la classe Counter en tant que composant React
class Counter extends Component<{}, CounterState> {
    // Étape 3 : Initialiser l'état du composant
    state: CounterState = {
        count: 0 // Initialiser le compteur à 0
    };

    // Étape 4 : Définir une méthode pour incrémenter le compteur
    increment = (): void => {
        this.setState({ count: this.state.count + 1 }); // Mettre à jour l'état en incrémentant le compteur
    };

    // Étape 5 : Méthode de rendu
    render(): JSX.Element {
        // Retourner un élément JSX affichant le compteur et un bouton
        return (
            <div>
                <p>Count: {this.state.count}</p> // Afficher la valeur actuelle du compteur
                <button onClick={this.increment}>Increment</button> // Bouton pour incrémenter le compteur
            </div>
        );
    }
}

// Étape 6 : Exporter le composant Counter pour pouvoir l'utiliser dans d'autres fichiers
export default Counter;