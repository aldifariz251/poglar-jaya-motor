"use client";

import { useEffect, useState } from "react";

interface CurrentYearProps {
  fallbackYear?: number;
}

export default function CurrentYear({ fallbackYear = 2026 }: CurrentYearProps) {
  const [year, setYear] = useState<number>(fallbackYear);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year}</>;
}