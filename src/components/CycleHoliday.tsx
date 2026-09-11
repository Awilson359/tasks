import React, { useState } from "react";
import { Button } from "react-bootstrap";

// You will need one state, either a string or an enumeration of 5 strings like QuestionType (perhaps named Holiday).

// You will need to define two functions (or two Records) that can take in an existing holiday and produce
// the next holiday - one function should produce the next holiday alphabetically, and the other produces the
// next holiday in the year.

// The view should render the current holiday with the text Holiday: followed by the emoji (e.g., Holiday: 🎃).

// The first button should include the text Alphabet somewhere (e.g., Advance by Alphabet) and changes the
// current holiday to the next one alphabetically.

// The second button should include the text Year somewhere (e.g., Advance by Year) and changes the current
// holiday to the next one in the year

type Holiday =
    | "christmas"
    | "halloween"
    | "new_years"
    | "thanksgiving"
    | "easter";

export function CycleHoliday(): React.JSX.Element {
    const [holiday, setHoliday] = useState<Holiday>("christmas");

    const HOLIDAY_TRANSITION_BY_YEAR: Record<Holiday, Holiday> = {
        christmas: "new_years",
        new_years: "easter",
        easter: "halloween",
        halloween: "thanksgiving",
        thanksgiving: "christmas",
    };
    const HOLIDAY_TRANSITION_ALPHABETICALLY: Record<Holiday,Holiday> = {
        christmas: "easter",
        easter: "halloween",
        halloween: "new_years", 
        new_years: "thanksgiving",
        thanksgiving: "christmas",
    }

    const HOLIDAY_EMOJIS: Record<Holiday, string> = {
        christmas: "🎄",
        easter: "🐰",
        halloween: "🎃",
        new_years: "🥂",
        thanksgiving: "🦃",
    };

    return (
        <div>
            <span>Current Holiday: {HOLIDAY_EMOJIS[holiday]}</span>
            <Button onClick={() => {setHoliday(HOLIDAY_TRANSITION_ALPHABETICALLY[holiday])}}>Next in Alphabet</Button>
            <Button onClick={() => {setHoliday(HOLIDAY_TRANSITION_BY_YEAR[holiday])}}>Next in Year</Button>
        </div>
    );
}
