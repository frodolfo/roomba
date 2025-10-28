import React from "react";
import { css } from "@emotion/react";

const rowStyle = css`
  display: flex;
  justify-content: flex-start;
  align-items: center;
`;

export const Grid = ({ grid, setGrid, lastPosition, roombaPosition }) => {
  return (
    <div style={{ display: "block" }}>
      {grid.map((row, rowIndex) => (
        <div
          key={`row${rowIndex}`}
          style={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
          }}
          data-YIndex={rowIndex}
        >
          {row.map((col, colIndex) => (
            <div
              key={`cell${rowIndex}-${colIndex}`}
              style={{
                border: "1px solid #000",
                height: "20px",
                width: "20px",
                padding: "2px",
                backgroundColor: col.isOccupied
                  ? "#ccc"
                  : col.isSelected
                  ? "#f00"
                  : "transparent",
              }}
              data-XPos={col.x}
              data-YPos={col.y}
              data-XIndex={colIndex}
              data-IsOccupied={col.isOccupied}
              data-IsSelected={col.isSelected}
            ></div>
          ))}
        </div>
      ))}
    </div>
  );
};
