import { useCallback, useState } from "react"

const OptimizedComponent = () => {

    const [count , setCount] = useState(0);
    const [text, setText] = useState("");

    const handleAddCount = useCallback (() => {
        console.log("🔵Button Clicked text:", text);        
        setCount((prev) => prev + 1);
    }, [text]);

    console.log("Component Re-Rendered");

    return (
        <div className="p-6 max-w-md mx-auto bg-red-400 rounded-xl shadow-md space-y-4 my-4 boredr border-gray-400">
            <h2 className="text-2xl font-bold text-green-600">With UseCallback</h2>
            <p className="text-gray-700 font-medium">
                count: <span className="text-green-500 font-bold">{count}</span>
            </p>
            <div className="flex gap-2 flex-col">
                <button
                onClick={handleAddCount}
                className="px-4 py-2 bg-amber-500 text-white rounded hover:bg-red-600 transition duration-300 focus:outline-none focus:ring-2
                focus:ring-green-500 focus:ring-opacity-50"
                >
                    Add Count
                </button>
                <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full px-3 py-2 border border-gray-400 rounded-md shadow-sm focus:outline-none focus:ring-green-400 focus:border-sky-600"
                placeholder="Type SomeThing..." />

            </div>
        </div>
    )
    
};

export default OptimizedComponent;