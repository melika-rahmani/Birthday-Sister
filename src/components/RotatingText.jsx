import { useEffect, useState } from "react";


function RotatingText(){
    const words = ["generous", "kind", "supportive", "bright", "brave", "unique"]

    const [index, setIndex] = useState("0")

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex+1) % words.length) 
        }, 1000)

        return () => clearInterval(interval)

    }, []);

    return(
        <>
        <div className="font-caveat text-4xl">
            <h1 className="text-black">For being so {""}
                <span className="text-[#de617c]">{words[index]}</span>
            </h1>
        </div>
        </>
    )
}
export default RotatingText;