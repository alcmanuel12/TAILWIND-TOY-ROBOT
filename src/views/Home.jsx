import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-2xl rounded-[40px] shadow-xl border-4 border-gray-200 p-10 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-white to-transparent opacity-50 rounded-t-[36px]"></div>

                <h1 className="text-5xl font-extrabold text-gray-700 mb-6 tracking-tight">
                    Robot Channel
                </h1>
                
                <div className="bg-gray-100 rounded-3xl p-6 shadow-inner mb-8 border-2 border-gray-200">
                    <p className="text-xl text-gray-600 leading-relaxed">
                        Bienvenido. Coloca el robot en el tablero 5x5, muévelo, gíralo y coloca paredes.
                    </p>
                </div>

                <Link to="/game">
                    <button className="bg-gradient-to-b from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white text-2xl font-bold py-4 px-12 rounded-full shadow-lg border-b-4 border-blue-800 transition-all transform hover:scale-105 active:scale-95 active:border-b-0 active:translate-y-1">
                        Comenzar
                    </button>
                </Link>
            </div>
        </div>
    )
}