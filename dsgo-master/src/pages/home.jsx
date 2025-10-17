import arena from "../assets/arenaPokemon.png";
import { NavPages } from "../components/navPages";

export function Home() {
    return (
        <main className="relative w-screen h-screen bg-white">
            
            <h1 className="sr-only">
                Página Inicial do Aplicativo
            </h1>

            <NavPages />
        </main>
    );
}