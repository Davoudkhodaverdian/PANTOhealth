"use client";
import React, { useRef, useEffect } from "react";
import * as d3 from "d3";

import { MultiSeriesChartData, SingleSeriesChartData } from "@/fundamental/models";
interface Props {
    chart: MultiSeriesChartData | SingleSeriesChartData;
}
const SingleChart: React.FC<Props> = ({ chart }) => {
  const ref = useRef<SVGSVGElement>(null);

  const width = 800;
  const height = 400;
  const margin = { top: 20, right: 20, bottom: 30, left: 40 };

  useEffect(() => {
    const svg = d3.select(ref.current);
    svg.selectAll("*").remove(); // پاک کردن نمودار قبلی

    // فیلتر کردن nullها
    const cleanData = chart.data.filter(d => d[1] !== null) as [number, number][];

    const x = d3
      .scaleLinear()
      .domain(d3.extent(cleanData, d => d[0]) as [number, number])
      .range([margin.left, width - margin.right]);

    const y = d3
      .scaleLinear()
      .domain(d3.extent(cleanData, d => d[1]) as [number, number])
      .range([height - margin.bottom, margin.top]);

    // رسم محور X
    svg
      .append("g")
      .attr("transform", `translate(0, ${height - margin.bottom})`)
      .call(d3.axisBottom(x));

    // رسم محور Y
    svg
      .append("g")
      .attr("transform", `translate(${margin.left}, 0)`)
      .call(d3.axisLeft(y));

    // خط اصلی
    const line = d3
      .line<[number, number]>()
      .defined(d => d[1] !== null)
      .x(d => x(d[0]))
      .y(d => y(d[1]));

    svg
      .append("path")
      .datum(cleanData)
      .attr("fill", "none")
      .attr("stroke", "steelblue")
      .attr("stroke-width", 1.5)
      .attr("d", line);
  }, [chart]);
    return (
        <div style={{ marginBottom: 40 }}>
            <h3>{chart.title}</h3>
            <svg ref={ref} width={width} height={height}></svg>
        </div>
    );
};

export default SingleChart;
