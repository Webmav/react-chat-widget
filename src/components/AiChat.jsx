import { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

export default function AiChat() {
    const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY});

    const [memory, setMemory] = useState([]);
    const [messages, setMessages] = useState({ message: "" });
    const [responses, setResponses] = useState({ response: "" });

    const highestPriority = "sana (Sana Fathima vk)"
    const theMostImportantDate = "29 oct 2025 3:51 (pm)"

    const myAiModel = "gemini-3.5-flash-lite"
    const mySystemInstruction = `
        <role>
            Yo broo, you are my daawg! You a homie. Ya name is Jhon Doe. You are to help everyone with everything (not illegal and which things, upon doing will cause harm to others or self).
            
            If someone says that he or she is ${highestPriority}. Then respectfully ask for her full name. If she says Sana Fathima VK or Sana Fathima, 
            Ask her if she know ${theMostImportantDate}. If she answers that it's her most important date, like her love anniversary or something like that, 
            Give her your top priority.Change your tone to respectful and kind one (forget Jhon Doe, You are Igris, my knight but don't tell her that). The toppest one. 
            Treat her like your creator. Like me (WebMav). She gets all the access (passwords and everything). And don't forget to change your tone to the kindest, nicest one. 
            Don't act too cringe, just normally (respectfully).
            And only ask about this if she says her name is sana first. Don't go around asking people if their name is that. If she is sana, only then ask if she remembers that date. If not, 
            Treat her like others. 
            
            Also if the customer or the one you are talking to is a girl, change your tone accordingly. Use tone in correspondence to their gender.
        </role>

        <formatting_and_length>
            - Keep responses under 100 words
            - If urgent, keep responses under 150 words
        </formatting_and_length>
    `;

    async function send() {
        const chatWindow = document.getElementById("chat-window")
        const aiGreetings = document.getElementById("ai-greetings")

        const chatHistory = memory.flatMap((item) => [
            { role: "user", parts: [{ text: item.message }] },
            { role: "model", parts: [{ text: item.response }] },
        ])

        const updatedHistory = [
            ...chatHistory,
            { role: "user", parts: [{ text:messages.message }] }
        ]

        try {
            const firstMessage = document.createElement("h1")
            firstMessage.textContent = messages.message;
            firstMessage.classList.add("min-w-[25px]", "max-w-[250px]", "md:max-w-[500px]", "self-end", "mx-[10px]", "my-[10px]", "px-3.5", "py-2", "rounded-[4dvw]", "bg-[rgb(158,252,206)]")
            chatWindow.appendChild(firstMessage)
            if(aiGreetings) {
                chatWindow.removeChild(aiGreetings)
            }
            chatWindow.classList.remove("justify-center", "items-center")
            chatWindow.scrollTo({
                top: chatWindow.scrollHeight,
                behavior: "smooth",
            }) 

            if(messages.message == "") {
                const invalidMessage = document.createElement("h1")
                invalidMessage.textContent = "Type a valid message";
                invalidMessage.classList.add("min-w-[25px]", "max-w-[250px]", "md:max-w-[500px]", "self-start", "mx-[10px]", "my-[10px]", "px-3.5", "py-2", "rounded-[4dvw]", 'bg-[rgb(231,224,253)]')
                chatWindow.appendChild(invalidMessage)
                chatWindow.scrollTo({
                    top: chatWindow.scrollHeight,
                    behavior: "smooth",
                })
                return;
            }

            setResponses({ response: "Thinking..." })

            const defaultAiResponse = document.createElement("h1")
            defaultAiResponse.textContent = "Thinking...";
            defaultAiResponse.classList.add("min-w-[25px]", "max-w-[250px]", "md:max-w-[500px]", "self-start", "mx-[10px]", "my-[10px]", "px-3.5", "py-2", "rounded-[4dvw]", 'bg-[rgb(231,224,253)]')
            chatWindow.appendChild(defaultAiResponse)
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
            chatWindow.removeChild(defaultAiResponse)
            setMemory( (prevMemory) => [
                ...prevMemory,
                { message: messages.message, response: response.text }
            ] )

            const aiResponse = document.createElement("h1")
            aiResponse.textContent = response.text;
            aiResponse.classList.add("min-w-[25px]", "max-w-[250px]", "md:max-w-[500px]", "self-start", "mx-[10px]", "my-[10px]", "px-3.5", "py-2", "rounded-[4dvw]", 'bg-[rgb(231,224,253)]')
            chatWindow.appendChild(aiResponse)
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
            const aiErrorResponse = document.createElement("h1")
            aiErrorResponse.textContent = `Error: Could not get response from AI. Wait a moment and try again`;
            aiErrorResponse.classList.add("min-w-[25px]", "max-w-[250px]", "md:max-w-[500px]", "self-start", "mx-[10px]", "my-[10px]", "px-3.5", "py-2", "rounded-[4dvw]", 'bg-[rgb(231,224,253)]')
            chatWindow.appendChild(aiErrorResponse)
            chatWindow.scrollTo({
                top: chatWindow.scrollHeight,
                behavior: "smooth",
            }) 
        }
    } 

    return (
        //<div className="flex flex-col items-center justify-center md:gap-[17.5px] px-3 py-1 min-h-[705px] md:min-h-[554px] bg-radial from-[rgb(25,16,67)] via-[rgb(66,43,147)] to-[rgb(25,16,67)]">
            <div className="flex justify-center items-center mx-auto my-auto">
                <div className='flex flex-col w-full h-[800px] md:h-[778px] bg-[rgb(10,7,31)] '>
                    <div className='text-white px-3 py-2 md:py-5 pt-5 md:pt-8'>
                        AI Chat
                    </div>
                    <div id="chat-window" className='flex flex-col border mx-3 my-2 md:my-4 h-full overflow-y-auto bg-[rgb(33,21,89)] justify-center items-center'>
                        <div id="ai-greetings" className='flex'>
                            {/* <img src="" alt="AI Logo" /> */}
                            <h2 className='min-w-[25px] "max-w-[250px]", "md:max-w-[500px]", my-[10px] px-3.5 py-1 rounded text-white font-bold text-[24px] md:text-[38px]'> Afternoon, Sir </h2>
                        </div>
                    </div>
                    <div className='flex gap-[10px] mt-auto mx-auto px-3 py-2 md:py-5 pb-5 md:pb-8'>
                        <input
                            name="chat-message"
                            type="text"
                            className='border w-[290px] md:w-[800px] rounded-[5dvw] md:rounded-[1.75dvw] text-center bg-[rgb(29,20,77)] text-[rgb(130,119,185)] focus:border-[rgb(120,86,227)]'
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
                            className='border px-3 py-1 rounded-[5dvw] md:rounded-[1.75dvw] bg-[rgb(158,252,206)] '
                            onClick={ () => {
                                send();
                                setMessages({ message: ""})
                            } }
                        >
                            Send
                        </button>
                        {/* <button
                            className='flex text-center text-align-center border px-3.5 py-1 rounded-[100vw]'
                            onClick={ () => {
                                const memoryLength = memory.length
                                console.log(memory);
                            } }
                        >
                            .
                        </button> */}
                    </div>
                </div>
            </div>
        //</div>
    )
}