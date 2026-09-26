import React, { useState } from "react";
import { Form } from "react-bootstrap";

export function ChangeColor(): React.JSX.Element {
    const [chosenColor, setChosenColor] = useState<string>("blue");
    const COLORS: string[] = [
        "blue",
        "red",
        "green",
        "orange",
        "purple",
        "cyan",
        "magenta",
        "white",
        "black",
    ];


    function updateColor(event: React.ChangeEvent<HTMLInputElement>){
        setChosenColor(event.target.value);
    }
    return (
        <div>
            <Form.Group controlId="colors">
                <Form.Label>Change Color</Form.Label>
                {COLORS.map((color: string) => (
                    <Form.Check
                        key={color}
                        type="radio"
                        inline
                        name="colors"
                        onChange={updateColor}
                        label={color}
                        value={color}
                        checked={chosenColor === color}
                    />
                ))}
            </Form.Group>
            <div data-testid="colored-box" style={{backgroundColor: chosenColor} }>You have chosen {chosenColor}</div>
        </div>
    );
}
