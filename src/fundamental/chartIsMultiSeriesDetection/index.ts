import {MultiSeriesChartData, SingleSeriesChartData} from "@/fundamental/models";
const chartIsMultiSeriesDetection = (chart: MultiSeriesChartData | SingleSeriesChartData): boolean => {
    return Array.isArray(chart.data?.[0]?.[1]);
}
export default chartIsMultiSeriesDetection;