import { ChartData } from '@/fundamental/models';
// import data from '@/fundamental/data.json';
const getChartData = async () => {
    try {
        const response = await fetch("https://gist.githubusercontent.com/neysidev/15a03751c9732a5a13b4ff1e1a3afe8d/raw/50b9524ba3a3bfdfcee166cd0afafd8f48ed2049/data.json");
        const data : ChartData = await response.json();
        return data as ChartData;
    } catch (error) {
        console.error("Error fetching chart data:", error);
        return [];
    }
}
export default getChartData;