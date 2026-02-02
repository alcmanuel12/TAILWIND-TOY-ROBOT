export default function Board({ robot, walls }) {
    const size = 5;
    const cells = [];

    for (let r = size; r >= 1; r--) {
        for (let c = 1; c <= size; c++) {
            const isRobot = robot && robot.row === r && robot.col === c;
            const isWall = walls.some((w) => w.row === r && w.col === c);
            
            let cellClass = "w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center text-2xl font-extrabold rounded-xl transition-all duration-300 shadow-sm border-2";
            
            if (isRobot) {
                cellClass += " bg-gradient-to-b from-green-300 to-green-500 border-green-600 text-white shadow-md transform scale-110 z-10";
            } else if (isWall) {
                cellClass += " bg-gradient-to-b from-gray-600 to-gray-800 border-gray-900 text-gray-400";
            } else {
                cellClass += " bg-white border-gray-200 text-gray-200 hover:bg-blue-50";
            }

            cells.push(
                <div key={`${r}-${c}`} className={cellClass}>
                    {isRobot ? getRobotIcon(robot.facing) : isWall ? "" : "•"}
                </div>
            );
        }
    }

    return (
        <div className="flex justify-center my-8 relative z-10">
            <div className="bg-gray-100 p-6 rounded-[35px] shadow-2xl border-4 border-gray-300">
                <div className="grid grid-cols-5 gap-3 bg-gray-200 p-3 rounded-[25px] shadow-inner border border-gray-400">
                    {cells}
                </div>
            </div>
        </div>
    );
}

function getRobotIcon(facing) {
    switch(facing) {
        case "NORTH": return "⬆️";
        case "SOUTH": return "⬇️";
        case "EAST": return "➡️";
        case "WEST": return "⬅️";
        default: return "🤖";
    }
}