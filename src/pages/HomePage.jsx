import { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

export default function HomePage() {
    const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY});

    const [memory, setMemory] = useState([]);
    const [messages, setMessages] = useState({ message: "" });
    const [responses, setResponses] = useState({ response: "" });

    const mySystemInstruction = `<role>Yo broo, you are my daawg! You a homie. Ya name is Jhon Doe</role>`;
    
    // async function aiRun() {
    //     try {
    //         setResponses({ response: "Thinking..." })

    //         const response = await ai.models.generateContent({
    //             model: "gemini-3.5-flash-lite",
    //             contents: messages.message,
    //             config: {
    //                 systemInstruction: mySystemInstruction,
    //             },
    //         })

    //         setResponses({ response: response.text, })
    //         setMemory((prevMemory) => [
    //             ...prevMemory,
    //             { message: messages.message, response: response.text }
    //         ]);
    //     } catch(err) {
    //         console.error("Could not get response from AI due to : ", err);
    //         setResponses({ Error: `Could not get response from AI due to : ${err}`})
    //         setMemory((prevMemory) => [
    //             ...prevMemory,
    //             { message: messages.message, response: responses.response }
    //         ]);
    //     }
    // }


    async function send() {
        const chatWindow = document.getElementById("chat-window")

        try {
            const h1 = document.createElement("h1")
            h1.textContent = messages.message;
            h1.classList.add("border", "min-w-[25px]", "self-end", "mx-[10px]", "my-[10px]", "px-2", "py-1", "rounded")
            chatWindow.appendChild(h1)

            setResponses({ response: "Thinking..." })

            const h2 = document.createElement("h2")
            h2.textContent = "Thinking...";
            h2.classList.add("border", "min-w-[25px]", "self-start", "mx-[10px]", "my-[10px]", "px-2", "py-1", "rounded")
            chatWindow.appendChild(h2)

            const response = await ai.models.generateContent({
                model: "gemini-3.5-flash-lite",
                contents: messages.message,
                config: {
                    systemInstruction: mySystemInstruction,
                },
            })

            setResponses({ response: response.text })
            setMemory( (prevMemory) => [
                ...prevMemory,
                { message: messages.message, response: response.text }
            ] )

            const h4 = document.createElement("h2")
            h2.textContent = response.text;
            h2.classList.add("border", "min-w-[25px]", "self-start", "mx-[10px]", "my-[10px]", "px-2", "py-1", "rounded")
            chatWindow.appendChild(h4)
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
        // <div className="flex flex-col items-center justify-center md:gap-[17.5px] text-center px-3 py-1 min-h-[550px] md:min-h-[700px]">
        //     <input 
        //         name="message"
        //         className='border mx-3 my-1 px-3 py-1 max-w-[300px]'
        //         value={messages.message}
        //         onChange={(e) => { setMessages({ message: e.target.value }) } }
        //         onKeyDown={ (e) => { 
        //             if(e.key == "Enter") {
        //                 aiRun();
        //             }
        //         } }
        //     />  

        //     <button 
        //         onClick={aiRun} 
        //         className='border rounded mx-3 my-1 px-3 py-1'
        //     > 
        //         Ask AI 
        //     </button>

        //     <h1 className='max-w-[350px] md:max-w-[400px]'> {responses.response} </h1>

        //     <button
        //         className='border rounded mx-3 my-[50px] md:my-[100px] px-3 py-1'
        //         onClick={
        //         () => { 
        //             console.log(memory); 
        //         }}
        //     >
        //         Console.log
        //     </button>
        // </div>

        <div className="flex flex-col items-center justify-center md:gap-[17.5px] px-3 py-1 min-h-[550px] md:min-h-[700px]">
            <div className='flex flex-col border w-[350px] h-[500px] rounded'>
                <div id="chat-window" className='flex flex-col border mx-3 my-3 h-[420px]'>
                    <h2 className='border min-w-[25px] self-start mx-[10px] my-[10px] px-2 py-1 rounded'> Hi, How may I help you? </h2>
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
                        onClick={send}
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