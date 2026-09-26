import React, { useState } from "react";
import { Form, Row, Col, Button } from "react-bootstrap";

export function GiveAttempts(): React.JSX.Element {
    const [attemptsLeft, setAttemptsLeft] = useState<number>(3);
    const [attemptsRequested, setAttemptsRequested] = useState<number>(0);

    function updateAttemptsRequested(
        event: React.ChangeEvent<HTMLInputElement>,
    ) {
        const parsedAttemptsRequested: number =
            parseInt(event.target.value) || 0;
        setAttemptsRequested(parsedAttemptsRequested);
    }

    function updateAttempts() {
        setAttemptsLeft(attemptsLeft + attemptsRequested);
    }

    function useAttempt() {
        setAttemptsLeft(attemptsLeft - 1);
    }

    return (
        <div>
            <Row>
                <Col>
                    <div>Attempts left: {attemptsLeft}</div>
                </Col>
                <Col>
                    <Button onClick={useAttempt} disabled={!attemptsLeft}>
                        Use
                    </Button>
                </Col>
            </Row>
            <Form.Group controlId="formGiveAttempts" as={Row}>
                <Form.Label column sm={2}>
                    Requested Attempts
                </Form.Label>
                <Col>
                    <Form.Control
                        type="number"
                        value={attemptsRequested}
                        onChange={updateAttemptsRequested}
                    />
                </Col>
                <Col>
                    <Button onClick={updateAttempts}>Gain</Button>
                </Col>
            </Form.Group>
        </div>
    );
}
