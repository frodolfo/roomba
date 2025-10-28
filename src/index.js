import React, { useEffect, useLayoutEffect, useState } from "react";
import * as ReactDOM from "react-dom";
import { ExampleButton } from "./ExampleButton";
import { Container } from "./Container";
import { Grid } from "./Grid";

const ROWS = 10;
const COLS = 10;
const STARTING_X = 5;
const STARTING_Y = 5;

function App() {
  const [grid, setGrid] = useState([]);
  const [roombaPosition, setRoombaPosition] = useState([
    STARTING_X,
    STARTING_Y,
  ]);
  const [lastPosition, setLastPosition] = useState([STARTING_X, STARTING_Y]);
  const [direction, setDirection] = useState("right");
  const [isInitialized, setIsInitialized] = useState(false);

  const isCellOccupied = (roombaPosition) => {
    let xPos = roombaPosition[1];
    let yPos = roombaPosition[0];
    let targetCell;

    // Debug
    console.log(
      "grid[(roombaPosition[1], roombaPosition[0])].isOccupied: ",
      grid[roombaPosition[1]][roombaPosition[0]].isOccupied
    );

    targetCell = grid[yPos][xPos];

    return targetCell?.isOccupied;
  };

  const moveRoomba = () => {
    let xVal, yVal;

    yVal = roombaPosition[0];
    xVal = roombaPosition[1];

    switch (direction.toUpperCase()) {
      case "RIGHT":
        if (xVal <= 8 && !isCellOccupied([yVal, xVal + 1])) ++xVal;
        break;

      case "LEFT":
        if (xVal >= 1 && !isCellOccupied([yVal, xVal - 1])) --xVal;
        break;

      case "UP":
        if (yVal >= 1 && !isCellOccupied([yVal - 1, xVal])) --yVal;
        break;

      default: // DOWN
        if (yVal <= 8 && !isCellOccupied([yVal + 1, xVal])) ++yVal;
    }

    // Debug
    console.log("moveRoomba direction: ", direction);
    console.log("moveRoomba roombaPosition:", roombaPosition);
    console.log("moveRoomba yVal, xVal: ", yVal, xVal);
    console.log("moveRoomba [xVal, yVal]: ", [yVal, xVal]);

    setLastPosition([...roombaPosition]);
    setRoombaPosition([yVal, xVal]);
  };

  const rotateRoomba = () => {
    switch (direction.toUpperCase()) {
      case "LEFT":
        setDirection("up");
        break;

      case "RIGHT":
        setDirection("down");
        break;

      case "UP":
        setDirection("right");
        break;

      default:
        setDirection("left");
    }
  };

  const removeArtifacts = () => {
    let targetCell;
    const tempGrid = structuredClone(grid);

    for (let i = 0; i < ROWS; i++) {
      for (let j = 0; j < COLS; j++) {
        targetCell = tempGrid[i][j];
        if (targetCell.isOccupied) {
          targetCell.isOccupied = false;

          tempGrid[i][j] = targetCell;
        }
      }
    }
    setGrid(structuredClone(tempGrid));
  };

  const placeArtifacts = (grid) => {
    const tempGrid = structuredClone(grid);
    const numOfArtifacts = Math.floor(Math.random() * 10) + 1;
    let randomX, randomY, targetObj;

    for (let i = 0; i < numOfArtifacts; i++) {
      // Ensure no artifact is placed in the current
      // position of the roomba
      do {
        randomX = Math.floor(Math.random() * 10);
        randomY = Math.floor(Math.random() * 10);
      } while (randomX === roombaPosition[1] && randomY === roombaPosition[0]);

      targetObj = tempGrid[randomY][randomX];
      targetObj.isOccupied = true;

      // Debug
      console.log("randomY: ", randomY);
      console.log("randomX: ", randomX);
      console.log("tempGrid[randomY][randomX]: ", tempGrid[randomY][randomX]);

      tempGrid[randomY][randomX] = targetObj;
    }
    setGrid(structuredClone(tempGrid));
  };

  useEffect(() => {
    const initializeGrid = () => {
      const matrix = [];

      for (let i = 0; i < ROWS; i++) {
        matrix[i] = [];

        for (let j = 0; j < COLS; j++) {
          matrix[i][j] = {
            x: j,
            y: i,
            isOccupied: false,
            isSelected: false,
          };
        }
      }

      console.log("matrix: ", matrix);

      placeArtifacts(matrix);
      setIsInitialized(true);
    };

    initializeGrid();
  }, []);

  useEffect(() => {
    if (Array.isArray(roombaPosition) && isInitialized) {
      const yPos = roombaPosition[0];
      const xPos = roombaPosition[1];
      const tempGrid = grid;
      let targetObj;

      tempGrid[lastPosition[0]][lastPosition[1]].isSelected = false;
      targetObj = tempGrid[yPos][xPos];

      if (typeof targetObj === "object") {
        targetObj.isSelected = true;
        tempGrid[targetObj.y][targetObj.x] = targetObj;
      }

      // Debug
      console.log("roombaPosition: ", roombaPosition);
      console.log("xPos: ", xPos);
      console.log("yPos: ", yPos);
      console.log("tempGrid[xPos][yPos]: ", tempGrid[yPos][xPos]);
      console.log("tempGrid: ", tempGrid);
      console.log("targetObj: ", targetObj);

      setGrid([...tempGrid]);
    }
  }, [JSON.stringify(roombaPosition), isInitialized]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <Container>
        <Grid
          grid={grid}
          setGrid={setGrid}
          lastPosition={lastPosition}
          roombaPosition={roombaPosition}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "5px",
            width: "100%",
            gap: "8px",
          }}
        >
          <ExampleButton label="Move" onClickHandler={moveRoomba} />
          <ExampleButton label="Rotate" onClickHandler={rotateRoomba} />
          <ExampleButton
            label="Place Artifacts"
            onClickHandler={() => {
              removeArtifacts();
              placeArtifacts(grid);
            }}
          />
          <ExampleButton
            label="Clear Artifacts"
            onClickHandler={() => {
              removeArtifacts();
            }}
          />
        </div>
      </Container>
    </div>
  );
}

const rootElement = document.getElementById("root");
ReactDOM.render(<App />, rootElement);
