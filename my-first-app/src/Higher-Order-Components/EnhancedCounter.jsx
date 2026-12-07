import React, { useState } from 'react'

const EnhancedCounter = (OriginalCounter,step) => {

    const NewCounter = (props) => {
        const [count, setCount] = useState(0);
        console.log("Props in EnhancedCounter:", props); // Log the props to check if they are being received correctly
        const increment = () => {
            setCount(count + step);
        }
        return (
                <OriginalCounter count={count} increment={increment} {...props}/>    
        )
    }

    return NewCounter;
}

export default EnhancedCounter