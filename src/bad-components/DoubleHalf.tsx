import React, {useState} from "react";
import { Button } from "react-bootstrap";

interface DoubleHalfProps {
    // The type is "a function that consumes nothing and returns nothing"
    setDoubleHalf: () => void;
}

function Doubler({setDoubleHalf}:DoubleHalfProps): React.JSX.Element {
    return (
        <Button
            onClick={setDoubleHalf}
        >
            Double
        </Button>
    );
}

function Halver({setDoubleHalf}:DoubleHalfProps): React.JSX.Element {
    return (
        <Button
            onClick={setDoubleHalf}
        >
            Halve
        </Button>
    );
}

export function DoubleHalf(): React.JSX.Element {
    const [dhValue, setDhValue] = useState<number>(10);
    const setHalf = () => {setDhValue(0.5 * dhValue)};
    const setDouble = () => {setDhValue(2 * dhValue);}
    return (
        <div>
            <h3>Double Half</h3>
            <div>
                The current value is: <span>{dhValue}</span>
            </div>
            <Doubler setDoubleHalf={setDouble}></Doubler>
            <Halver setDoubleHalf={setHalf}></Halver>
        </div>
    );
}

