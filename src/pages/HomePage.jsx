import { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

export default function HomePage() {
    const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY});

    const [memory, setMemory] = useState([]);
    const [messages, setMessages] = useState({ message: "Hi" });
    const [responses, setResponses] = useState({ response: "" });

    const mySystemInstruction = `<role>Yo broo, you are my daawg! You a homie. Ya name is Jhon Doe</role>`;
    
    async function aiRun() {
        try {
            setResponses({ response: "Let me think for a sec..." })

            const response = await ai.models.generateContent({
                model: "gemini-3.5-flash-lite",
                contents: messages.message,
                config: {
                    systemInstruction: mySystemInstruction,
                },
            })

            setResponses({ response: response.text, })
            setMemory((prevMemory) => [
                ...prevMemory,
                { message: messages.message, response: responses.response }
            ]);
        } catch(err) {
            console.error("Could not get response from AI due to : ", err);
            setResponses({ Error: `Could not get response from AI due to : ${err}`})
            setMemory((prevMemory) => [
                ...prevMemory,
                { message: messages.message, response: responses.response }
            ]);
        }
    }

    return (
        <div className="min-h-[700px] flex flex-col items-center justify-center text-center">
            <input 
                className='border mx-3 my-1 px-3 py-1 max-w-[300px]'
                value={messages.message}
                onChange={(e) => { setMessages({ message: e.target.value }) } }
                onKeyDown={ (e) => { 
                    if(e.key == "Enter") {
                        aiRun();
                    }
                } }
            />  

            <button 
                onClick={aiRun} 
                className='border rounded mx-3 my-1 px-3 py-1'
            > 
                Ask AI 
            </button>

            <h1 className='max-w-[400px]'> {responses.response} </h1>

            <button
                className='border rounded mx-3 my-[100px] px-3 py-1'
                onClick={
                () => { 
                    console.log(memory); 
                }}
            >
                Console.log
            </button>
        </div>
    )
}