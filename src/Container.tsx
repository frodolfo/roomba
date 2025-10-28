import React, { useLayoutEffect, useState } from "react";
import styled from "@emotion/styled";

const ContainerStyled = styled.div`
  display: flex;
  flex-direction: column;
  padding: 12px;
  justify-content: center;
  align-items: center;
  border: "1px solid #f00";
`;

export const Container = ({ children }) => {
  const [grid, setGrid] = useState([]);

  useLayoutEffect(() => {
    const initializeGrid = () => {
      const matrix = [];
      const rows = 10;
      const cols = 10;

      for (let i = 0; i < rows; i++) {
        matrix[i] = [];
        for (let j = 0; j < cols; j++) {
          matrix[i][j] = {
            y: i,
            x: j,
            isOccupied: false,
            isSelected: false,
          };
        }
      }

      console.log("matrix: ", matrix);
      setGrid(matrix);
    };

    initializeGrid();
  }, []);

  return <ContainerStyled>{children}</ContainerStyled>;
};
