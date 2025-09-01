import {Doughnut} from "react-chartjs-2";
import {pie_colours} from "@/*/config/site-config-default.js";
import colorVariables from "@project/colors.module.scss";

export const PieGraph = ({
                             data,
                             totalCount,
                             nameProperty,
                             otherPropertyValue
   }) => {
    const reducePieChartData = (data, nameProperty, otherPropertyValue) => {
        data = data.map(obj => {
            return {
                ...obj,
                "ord": obj[nameProperty] === otherPropertyValue ? -1 : obj.count,
            }
        });
        data = data.sort((a,b) => {return b.ord - a.ord;})
        let reducedArray = data;
        if (data.length > 9) {
            // Reduce the array to 9 elements
            reducedArray = data.slice(0, 9);
            const otherElements = data.slice(9);

            // Sum the count properties of the reduced elements
            const otherCount = otherElements.reduce((total, obj) => total + obj.count, 0);
            const otherObject = {
                count: otherCount
            }
            otherObject[nameProperty] = otherPropertyValue;
            const existingIndex = reducedArray.findIndex(obj => obj[nameProperty] === otherObject[nameProperty]);

            if (existingIndex !== -1) {
                otherObject.count += reducedArray[existingIndex].count;
                reducedArray[existingIndex] = otherObject;
            } else {
                reducedArray.push(otherObject);
            }
        }

        return reducedArray.map((obj, key) => {
            return {
                ...obj,
                "value": parseFloat(obj.count/totalCount * 100).toFixed(2),
                "color": pie_colours[key % parseInt(pie_colours.length)],
            }
        });
    }

    const reducedData = reducePieChartData(data, nameProperty, otherPropertyValue);

    const pieData = {
        labels: reducedData.length ? reducedData.map(item => item.bank_name) : ['empty'],
        datasets: [
            {
                label: '%',
                data: reducedData.length ? reducedData.map(item => item.value) : [100],
                backgroundColor: reducedData.length ? reducedData.map(item => item.color) : [colorVariables.pieEmptyBackground],
                borderColor: reducedData.length ? reducedData.map(item => item.color) : [colorVariables.pieEmptyBackground],
                borderWidth: 1,
            },
        ],
    };

    const options = {
        plugins: {
            legend: {
                display: false
            },
        },
        cutout: 35
    }

    return (
        <Doughnut data={pieData} options={options} />
    );
};
