import React, { useState, useEffect } from 'react';
import { Doughnut } from '@reactchartjs/react-chart.js';
import randomColor from 'randomcolor';
import { Typography, TextField, IconButton } from '@material-ui/core';
import { DateRangePicker, DateRangeDelimiter } from '@material-ui/pickers';
import RotateLeftIcon from '@material-ui/icons/RotateLeft';
import withRemoteConnection from '../HOC/withRemoteConnection';
import CardService from '../../services/Cards';

import './style.css';

const Chart = withRemoteConnection(() => {
  const [data, setData] = useState({});
  const [range, setRange] = useState([null, null]);

  const service = new CardService();

  const convertData = (values) => {
    const colors = randomColor({
      count: values.categories.length,
      luminosity: 'light',
    });

    return {
      labels: values.categories,
      datasets: [
        {
          label: '# of Categories',
          data: values.costs,
          backgroundColor: colors,
        },
      ],
    };
  };

  const load = async () => {
    const chartData = await service.getChartData();
    setData(convertData(chartData));
  };

  const handleDateRange = (newRange) => {
    console.log(newRange);
    setRange(newRange);
  };

  const loadRange = async () => {
    const [start, end] = range;
    if (start && end) {
      const chartData = await service.getChartDataRange(start.toISODate(), end.toISODate());
      setData(convertData(chartData));
    }
  };

  const resetRange = () => {
    setRange([null, null]);
    load();
  };

  useEffect(load, []);
  useEffect(loadRange, [range]);

  return (
    <div className="chart-wrapper">
      <Typography className="chart-title" variant="h4">Expenses chart</Typography>
      <DateRangePicker
        startText="Start date"
        endText="End date"
        value={range}
        onChange={handleDateRange}
        renderInput={(startProps, endProps) => (
          <div className="chart-picker">
            <TextField {...startProps} />
            <DateRangeDelimiter> to </DateRangeDelimiter>
            <TextField {...endProps} />
            <IconButton color="primary" component="span" className="chart-picker-reset">
              <RotateLeftIcon onClick={resetRange} />
            </IconButton>
          </div>
        )}
      />
      <Doughnut data={data} />
    </div>

  );
});

export default Chart;
