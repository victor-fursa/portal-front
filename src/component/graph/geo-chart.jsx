import { Chart } from "react-google-charts";

export const GeoChart = ({geoChartData}) => {
    return (<Chart
        chartType="GeoChart"
        width="100%"
        height="100%"
        data={geoChartData.data}
        options={geoChartData.options}
    />)
};
