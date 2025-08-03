import React from 'react';
import Home from "./components/home";
import getChartData from '@/fundamental/getChartData';
import { ChartData } from '@/fundamental/models';

export default async function HomePage() {
  const data : ChartData = await getChartData();

  return (
    <>
      <Home data={data} />
    </>
  );
}
