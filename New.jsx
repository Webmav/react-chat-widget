import { useRef } from 'react';

export default function New() {
    const myRef = useRef(null)

    function refExample() {
        myRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center',
        });
    }

    return(
        <div className='mt-[1000px]'>
            <h1>Hi</h1>
            <h2 ref={myRef}>Hello</h2>

            <button className='mt-[1000px]' onClick={refExample}>GIE</button>
        </div>
    )
}