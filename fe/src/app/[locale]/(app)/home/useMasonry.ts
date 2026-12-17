"use client";

import { useState, useEffect } from "react";

// Hàm tiện ích để chia một mảng lớn thành N mảng con
// Ví dụ: [1, 2, 3, 4, 5] chia thành 2 cột => Cột 1: [1, 3, 5], Cột 2: [2, 4]
function createMasonryColumns<T>(data: T[], columnCount: number): T[][] {
  const columns: T[][] = Array.from({ length: columnCount }, () => []);

  data.forEach((item, index) => {
    // Logic: Item index 0 vào cột 0, Item index 1 vào cột 1... xoay vòng
    columns[index % columnCount].push(item);
  });

  return columns;
}

export function useMasonry<T>(data: T[]) {
  const [columns, setColumns] = useState<T[][]>([[]]);

  useEffect(() => {
    const calculateColumns = () => {
      const width = window.innerWidth;
      let colCount = 2;

      if (width >= 1536) {
        colCount = 5;
      } else if (width >= 768) {
        colCount = 3;
      } else if (width >= 480) {
        colCount = 2;
      } else {
        colCount = 2;
      }

      setColumns(createMasonryColumns(data, colCount));
    };

    calculateColumns();

    window.addEventListener("resize", calculateColumns);

    // Cleanup event listener khi unmount
    return () => window.removeEventListener("resize", calculateColumns);
  }, [data]);

  return columns;
}
