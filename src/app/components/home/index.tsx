import chartIsMultiSeriesDetection from '@/fundamental/chartIsMultiSeriesDetection';
import { ChartData } from '@/fundamental/models';
import React from 'react';
import SingleChart from '../singleChart';
import MultiChart from '../multiChart';
interface Props {
    data: ChartData
}
const Home: React.FC<Props> = ({ data }) => {

    return (
        <main className="p-12 ">
            <h1 className="font-bold text-center">Welcome to PANTOhealth</h1>
            <>
            {
                data.map((chart,index) => (
                    !chartIsMultiSeriesDetection(chart) ? <SingleChart key={index} chart={chart} /> : 
                    <MultiChart key={index} chart={chart} />
                ))
            }
            </>
        </main>
    )
}
export default Home;