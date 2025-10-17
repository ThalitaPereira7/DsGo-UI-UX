import banner from "../assets/bannerInicial.png"
import { Link } from "react-router-dom";
import Button from "../components/button";

export function Init() {
    return(
        <main
            className="w-screen min-h-screen relative bg-cover bg-center bg-no-repeat flex items-center justify-center"
            style={{ backgroundImage: `url(${banner})`, backgroundPosition: 'center center' }}
        >
    

            {/* botão posicionado mais abaixo: centrado horizontalmente e com espaçamento responsivo desde o bottom */}
            <div className="absolute left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center justify-center px-4 bottom-8 sm:bottom-12 md:bottom-20">
                <Button/>
            </div>
        </main>
    );
}