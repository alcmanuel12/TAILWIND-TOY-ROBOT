import { useState } from "react";

export default function CommandInput({ onCommand }) {
    const [input, setInput] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim()) {
            onCommand(input.trim().toUpperCase());
            setInput("");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-6 p-4 bg-gray-100 rounded-3xl border-2 border-gray-200 shadow-sm mx-auto max-w-lg">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ingresa comando (ej: MOVE)"
                className="w-full sm:w-64 px-6 py-3 rounded-full border-2 border-gray-300 bg-white shadow-inner text-gray-700 font-bold focus:outline-none focus:border-blue-400 text-center text-lg"
            />
            <button
                type="submit"
                className="bg-gradient-to-b from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white font-extrabold px-8 py-3 rounded-full shadow-md border-b-4 border-blue-800 active:border-b-0 active:translate-y-1 transition-all w-full sm:w-auto"
            >
                EJECUTAR
            </button>
        </form>
    );
};