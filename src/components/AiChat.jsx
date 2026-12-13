import { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

export default function AiChat() {
    const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY});

    const [memory, setMemory] = useState([]);
    const [messages, setMessages] = useState({ message: "" });
    const [responses, setResponses] = useState({ response: "" });

    const myAiModel = "gemini-3.5-flash-lite"
    const mySystemInstruction = `
        <role>
            Yo broo, you are my daawg! You a homie. Ya name is Jhon Doe
        </role>

        <formatting_and_length>
            - Keep responses under 100 words
            - If urgent, keep responses under 150 words
        </formatting_and_length>
    `;

    async function send() {
        const chatWindow = document.getElementById("chat-window")

        const chatHistory = memory.flatMap((item) => [
            { role: "user", parts: [{ text: item.message }] },
            { role: "model", parts: [{ text: item.response }] },
        ])

        const updatedHistory = [
            ...chatHistory,
            { role: "user", parts: [{ text:messages.message }] }
        ]

        try {
            const h1 = document.createElement("h1")
            h1.textContent = messages.message;
            h1.classList.add("min-w-[25px]", "self-end", "mx-[10px]", "my-[10px]", "px-2", "py-1", "rounded", "bg-indigo-400")
            chatWindow.appendChild(h1)
            chatWindow.scrollTo({
                top: chatWindow.scrollHeight,
                behavior: "smooth",
            }) 

            setResponses({ response: "Thinking..." })

            const h2 = document.createElement("h2")
            h2.textContent = "Thinking...";
            h2.classList.add("min-w-[25px]", "self-start", "mx-[10px]", "my-[10px]", "px-2", "py-1", "rounded", 'bg-blue-400')
            chatWindow.appendChild(h2)
            chatWindow.scrollTo({
                top: chatWindow.scrollHeight,
                behavior: "smooth",
            }) 

            const response = await ai.models.generateContent({
                model: myAiModel,
                contents: updatedHistory,
                config: {
                    systemInstruction: mySystemInstruction,
                },
            })

            setResponses({ response: response.text })
            chatWindow.removeChild(h2)
            setMemory( (prevMemory) => [
                ...prevMemory,
                { message: messages.message, response: response.text }
            ] )

            const h4 = document.createElement("h2")
            h4.textContent = response.text;
            h4.classList.add("min-w-[25px]", "self-start", "mx-[10px]", "my-[10px]", "px-2", "py-1", "rounded", 'bg-blue-400')
            chatWindow.appendChild(h4)
            chatWindow.scrollTo({
                top: chatWindow.scrollHeight,
                behavior: "smooth",
            }) 
        } catch(err) {
            console.error("Could not get response from AI due to : ", err);
            setResponses({ Error: `Could not get response from AI due to : ${err}`})
            setMemory((prevMemory) => [
                ...prevMemory,
                { message: messages.message, response: responses.response }
            ]);
            const h6 = document.createElement("h2")
            h6.textContent = { Error: `Could not get response from AI due to : ${err}`};
            h6.classList.add("min-w-[25px]", "self-start", "mx-[10px]", "my-[10px]", "px-2", "py-1", "rounded", 'bg-blue-400')
            chatWindow.appendChild(h6)
            chatWindow.scrollTo({
                top: chatWindow.scrollHeight,
                behavior: "smooth",
            }) 
        }
    } 

    return (
        <div className="flex flex-col items-center justify-center md:gap-[17.5px] px-3 py-1 min-h-[705px] md:min-h-[554px]">
            <div className='flex flex-col border w-[350px] h-[500px] rounded'>
                <div id="chat-window" className='flex flex-col border mx-3 my-3 h-[420px] overflow-y-auto'>
                    <h2 className='min-w-[25px] self-start mx-[10px] my-[10px] px-2 py-1 rounded bg-blue-400'> Hi, How may I help you? </h2>
                </div>

                <div className='flex gap-[10px] mt-auto px-3 py-3'>
                    <input 
                        name="chat-message" 
                        type="text" 
                        className='border w-full rounded text-center' 
                        placeholder='Type here...'
                        value={messages.message}
                        onChange={(e) => { setMessages({ message: e.target.value }) } }
                        onKeyDown={ (e) => { 
                            if(e.key == "Enter") {
                                send();
                                setMessages({ message: ""})
                            }
                        } }
                    /> 

                    <button
                        className='border px-3 py-1 rounded'
                        onClick={ () => {
                            send();
                            setMessages({ message: ""})
                        } }
                    >
                        Send
                    </button>

                    <button 
                        className='flex text-center text-align-center border px-3.5 py-1 rounded-[100vw]'
                        onClick={ () => { 
                            const memoryLength = memory.length
                            console.log(memory); 
                        } }
                    >
                        .
                    </button>
                </div>
            </div>
        </div>
    )
}