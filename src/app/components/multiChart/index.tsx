"use client";
import React, { useRef, useEffect } from "react";
import * as d3 from "d3";

import { MultiSeriesChartData, SingleSeriesChartData } from "@/fundamental/models";
interface Props {
  chart: MultiSeriesChartData | SingleSeriesChartData;
}
const MultiChart: React.FC<Props> = ({ chart }) => {
  const ref = useRef<SVGSVGElement>(null);

  const width = 800;
  const height = 400;
  const margin = { top: 20, right: 20, bottom: 30, left: 40 };

  useEffect(() => {
    const svg = d3.select(ref.current);
    svg.selectAll("*").remove();

    const timestamps = chart.data.map(d => d[0]);

    const allValues: (number | null)[] = chart.data.flatMap(d => d[1]);

    const x = d3
      .scaleLinear()
      .domain(d3.extent(timestamps) as [number, number])
      .range([margin.left, width - margin.right]);

    const y = d3
      .scaleLinear()
      .domain(d3.extent(allValues.filter(v => v !== null) as number[]) as [number, number])
      .range([height - margin.bottom, margin.top]);

    svg
      .append("g")
      .attr("transform", `translate(0, ${height - margin.bottom})`)
      .call(d3.axisBottom(x));

    svg
      .append("g")
      .attr("transform", `translate(${margin.left}, 0)`)
      .call(d3.axisLeft(y));

    // ۳ سری داده جداگانه برای رسم
    const series: [number, (number | null)][][] = [0, 1, 2].map(index =>
      chart.data.map(([t, values]) => [t, (values as any)[index]])
    );

    const colors = ["blue", "green", "red"];

    series.forEach((serieData, i) => {
      const line = d3
        .line<[number, number | null]>()
        .defined(d => d[1] !== null)
        .x(d => x(d[0]))
        .y(d => y(d[1] as number));

      svg
        .append("path")
        .datum(serieData)
        .attr("fill", "none")
        .attr("stroke", colors[i])
        .attr("stroke-width", 1.5)
        .attr("d", line);
    });
  }, [chart]);

  return (
    <div style={{ marginBottom: "40px" }}>
      <h3>{chart.title}</h3>
      <svg ref={ref} width={width} height={height} />
    </div>
  );
};

export default MultiChart;
