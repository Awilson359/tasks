import React from "react";
import "./App.css";
import wiz from "./assets/imgs/wiz.jpeg";
import { Button, Container, Row, Col } from "react-bootstrap";

function App(): React.JSX.Element {
    return (
        <div className="App">
            <header className="App-header">
                UD CISC275 with React Hooks and TypeScript
            </header>
            <p>
                Edit <code>src/App.tsx</code> and save. This page will
                automatically reload.
            </p>
            <h1>ALEX WILSON!!!</h1>
            <p>Hello World</p>
            <Button
                onClick={() => {
                    console.log("Hello World!");
                }}
            >
                Log Hello World
            </Button>
            <p>This is Wiz</p>
            <img src={wiz} alt="Wiz the Cat" width={200}></img>
            <p>These are my favorite Star Wars Movies</p>
            <ol>
                <li>Return of the Jedi</li>
                <li>Empire Strikes Back</li>
                <li>Revenge of the Sith</li>
                <li>A New Hope</li>
                <li>Rogue One</li>
            </ol>
            <Container>
                <Row>
                    <Col>
                        <div className="red-rectangle"></div>
                    </Col>
                    <Col>
                        <div style={{backgroundColor: "red", height: 100, width: 200}}></div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default App;
