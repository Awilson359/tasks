import React, { useState } from "react";
import { Form } from "react-bootstrap";

export function EditMode(): React.JSX.Element {
    const [inEditMode, setInEditMode] = useState<boolean>(false);
    const [usersName, setUsersName] = useState<string>("Your Name");
    const [isStudent, setIsStudent] = useState<boolean>(true);

    function updateEditMode(event: React.ChangeEvent<HTMLInputElement>) {
        setInEditMode(event.target.checked);
    }

    function updateIsStudent(event: React.ChangeEvent<HTMLInputElement>) {
        setIsStudent(event.target.checked);
    }

    function updateName(event: React.ChangeEvent<HTMLInputElement>) {
        setUsersName(event.target.value);
    }

    return (
        <div>
            <Form.Group>
                <Form.Check
                    type="switch"
                    id="is-edit-mode-check"
                    label="Edit?"
                    checked={inEditMode}
                    onChange={updateEditMode}
                />
            </Form.Group>
            { inEditMode &&  (<Form.Group>
                    <Form.Check
                        type="checkbox"
                        id="is-student-check"
                        label="Are you a Student?"
                        checked={isStudent}
                        onChange={updateIsStudent}
                    />
                    <Form.Label>User Name:</Form.Label>
                    <Form.Control
                        value={usersName}
                        onChange={updateName}
                    />
                </Form.Group>)}
            <div>
                {inEditMode ?
                    ``
                :   `${usersName} is ${isStudent ? "a student" : "not a student"}.`
                }
            </div>
        </div>
    );
}
