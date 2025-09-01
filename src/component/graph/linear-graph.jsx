import {useMemo} from "react";
import moment from "moment/moment.js";

import colorVariables from "@project/colors.module.scss";
import {Line} from "react-chartjs-2";

export const LinearGraph = ({
                                               data,
                                               startDate,
                                               endDate
                                           }) => {

    const timestampToPeriodLabel = (timestamp, startDate) => {
        const date = new Date((parseInt(timestamp) * 1000));
        if ((startDate - endDate) === 0) {

            // Extract hours and minutes from the Date object
            const hours = date.getHours();
            const minutes = date.getMinutes();

            // Format hours and minutes with leading zeros if necessary
            const formattedHours = hours < 10 ? '0' + hours : hours;
            const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;

            // Return the formatted hours and minutes
            return `${formattedHours}:${formattedMinutes}`;
        }
        return date.toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit' });
    }

    const graphData = useMemo(() => {
        const offsetMinutes = moment().utcOffset()
        const end = moment(endDate).unix() + offsetMinutes * 60;
        return  data.filter(( obj) => {
            if ((startDate - endDate) === 0) {
                let m = moment();
                let roundDownHour = (m.minute() || m.second() || m.millisecond() ? m.startOf('hour') : m.startOf('hour')).unix();
                let roundDownDay = moment(startDate).add(offsetMinutes, 'minutes').startOf('day').unix();
                m = moment(startDate).add(offsetMinutes, 'minutes');
                let roundUpDay = (m.hour() || m.minute() || m.second() || m.millisecond() ? m.add(1, 'day').startOf('day') : m.startOf('day')).unix();
                let objData = parseInt(obj.interval);
                return  objData > roundDownDay && objData <= roundUpDay && objData <= roundDownHour;
            } else {
                return  parseInt(obj.interval) <= end;
            }
        });
    }, [data]);

    const graph = {
        labels: graphData.map(item => timestampToPeriodLabel(item.interval, startDate)),
        datasets: [
            {
                label: 'Conversion',
                data: graphData.map(item => {
                    if (item.count === 0) {
                        return 0;
                    }
                    return parseInt(item.success/item.count * 100);
                }),
                fill: 'start',
                backgroundColor: (context) => {
                    const ctx = context.chart.ctx;
                    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
                    gradient.addColorStop(0, colorVariables.chartGradientStart);
                    gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
                    return gradient;
                },
                borderColor: colorVariables.chartLineColor,
                borderWidth: 2,
                tension: 0,
            },
        ],
    };


    const options = {
        plugins: {
            legend: {
                display: false
            },
        },
        scales: {
            y: {
                min: 0,
                max: 110,
                border: {
                    display: false,
                },
                grid: {
                    color: colorVariables.chartGridColor,
                },
                ticks: {
                    callback: (value, index, values) => (index == (values.length-1)) ? undefined : value,
                    color: colorVariables.chartTicksColor
                },
            },
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    color: colorVariables.chartTicksColor,
                },
            }
        },
        layout: {
            left: 0,
            right: 0,
            top: 10,
            bottom: 10
        },
        maintainAspectRatio: false,
    }


    return (
        <Line data={graph} options={options}  />
    );
};
