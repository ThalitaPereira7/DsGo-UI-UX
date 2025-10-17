import missoes from "../assets/missoes.png";
import inventario from "../assets/inventario.png";
import geoloc from "../assets/geoloc.png";
import camera from "../assets/camera.png";
import { NavLink } from "react-router-dom";

export function NavPages() {
  return (
    <nav
      aria-label="Navegação principal do aplicativo"
      className="w-screen h-screen flex items-center justify-center p-4 pointer-events-none"
    >
      <div className="w-full max-w-4xl pointer-events-auto">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-4">
          <li>
            <NavLink
              to="/missoes"
              className="group block aspect-square border border-[#E0E0E0] rounded-lg p-4 flex flex-col items-center justify-center hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Ir para Missões"
            >
              <span className="text-center text-[16px] sm:text-[18px] font-semibold">
                Missões
              </span>

              <img
                src={missoes}
                alt="Ícone de missões"
                className="w-25 h-25 object-contain mb-2 group-hover:brightness-95"
              />
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/inventario"
              className="group block aspect-square rounded-lg p-4 border border-[#E0E0E0] flex flex-col items-center justify-center hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Ir para Inventário"
            >
              <span className="text-center text-[16px] sm:text-[18px] font-semibold">
                Inventário
              </span>
              <img
                src={inventario}
                alt="Ícone de inventário"
                className="w-25 h-25 object-contain mb-2"
              />
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/geolocalizacao"
              className="group block aspect-square rounded-lg p-4 border border-[#E0E0E0] flex flex-col items-center justify-center hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Ir para GeoLocalização"
            >
              <span className="text-center text-[14px] sm:text-[16px] font-semibold">
                Geo Localização
              </span>
              <img
                src={geoloc}
                alt="Ícone de geolocalização"
                className="w-25 h-25 object-contain mb-2"
              />
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/camera"
              className="group block aspect-square rounded-lg p-4 border border-[#E0E0E0] flex flex-col items-center justify-center hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Ir para Câmera"
            >
              <span className="text-center text-[16px] sm:text-[18px] font-semibold">
                Câmera
              </span>
              <img
                src={camera}
                alt="Ícone de câmera"
                className="w-25 h-25 object-contain mb-2"
              />
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
