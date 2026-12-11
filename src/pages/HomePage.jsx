import { useState } from 'react';

export default function HomePage() {
    const [messages, setMessages] = useState({
        message: "Hi",
    })

    return (
        <dev className="min-h-[700px]">
            HomePage    
        </dev>
    )
}