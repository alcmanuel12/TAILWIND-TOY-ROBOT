export default function RobotReport( {report} ) {
    return (
        <div className="flex justify-center mt-6 h-12">
            {report && (
                <div className="bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 px-8 py-2 rounded-full border-2 border-yellow-300 font-bold shadow-md flex items-center animate-bounce-slow">
                    <span className="mr-2">📡</span> Reporte: {report}
                </div>
            )}
        </div>
    );
}