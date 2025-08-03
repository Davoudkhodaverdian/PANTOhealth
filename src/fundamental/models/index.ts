
export interface SingleSeriesChartData {
    title: string;
    data: [number, number | null][];
}
export interface MultiSeriesChartData {
    title: string;
    data: [number, number[]][];
}
export interface ChartData extends Array<SingleSeriesChartData | MultiSeriesChartData> {}

