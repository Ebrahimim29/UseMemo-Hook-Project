import { useMemo, useState } from "react"

const NormalComponent = () => {
    
    const [count, setCount] = useState(0);
    const [text, setText] = useState("");

    const heavyCalculation = useMemo(() => {
        let total = 0;
        for (let i=0; i<1e8; i++){
            total += i;
        }
        console.log("🔵Heavy Calculation is Running...");
        return total + count;        
    }, [count])

    return (
        <div className="p-6 max-w-md mx-auto bg-slate-600 rounded-xl shadow-md space-y-4 my-4 border border-gray-500">
            <h2 className="text-2xl font-bold text-amber-600">Without UseMomo</h2>
            <p className="text-gray-700 font-medium">Result: 
                <span className="text-indigo-500 font-bold">{heavyCalculation}</span>
            </p>
            <div className="space-y-3">
                <button
                onClick={() => setCount((prev) => prev + 1)} 
                className="px-4 py-2 bg-emerald-400 text-white rounded-2xl hover:bg-amber-600 transition duration-300 focus:outline-1 focus:ring-2 focus:ring-red-400 focus:ring-opacity-50">
                    Add Count
                </button>
                <input 
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full px-3 py-2 border border-gray-500 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-sky-400"
                placeholder="Type SomeThing..."
                 />
            </div>
        </div>
    );
};

export default NormalComponent;