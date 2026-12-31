import {
  Chart,
  Filler,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  TimeScale,
  Tooltip
} from 'chart.js';
import 'chartjs-adapter-date-fns';

Chart.register(Filler, LinearScale, LineController, LineElement, PointElement, TimeScale, Tooltip);

const gridColor = '#CCDCE666';

// https://w.geojs.io/traffic is JSONP and calls this as a global
window.traffic_data = function (traffic_levels) {
  new Chart(document.getElementById('traffic-chart'), {
    type: 'line',
    data: {
      datasets: [{
        data: traffic_levels,
        fill: true,
        tension: 0.4,
        borderWidth: 1,
        borderColor: '#209cee',
        backgroundColor: 'rgba(32,156,238,0.4)'
      }]
    },
    options: {
      // This and the axis paddings below keep Chart.js 2's plot area and label positions
      layout: {
        padding: { right: 8.52 }
      },
      hover: {
        mode: 'index'
      },
      scales: {
        x: {
          type: 'time',
          // The negative tick padding below lifts the labels, give the axis that height back or their feet get clipped
          afterFit: axis => {
            axis.height += 4.63;
          },
          time: {
            parser: 'dd/MM/yyyy',
            unit: 'day',
            tooltipFormat: 'MMM d, yyyy'
          },
          grid: {
            // Chart.js 2 drew the first vertical line darker
            color: context => context.index === 0 ? 'rgba(0,0,0,0.25)' : gridColor,
            tickLength: 10
          },
          border: {
            color: gridColor
          },
          ticks: {
            // Chart.js 4 works out how many labels to skip from the number of days, Chart.js 2 from one fewer.
            // For our 60 days that's the same as a label being ~1.8% (0.262px) smaller
            autoSkipPadding: -0.262,
            padding: -4.63
          }
        },
        y: {
          // Chart.js 4 rebuilds these ticks after the x axis has taken its space, so small screens get fewer.
          // Chart.js 2 only ever used the full chart height. Chart.js sets the real height again afterwards
          beforeBuildTicks: axis => {
            axis.height = axis.chart.height;
          },
          title: {
            display: true,
            text: 'Requests/day (in millions)',
            padding: { top: 4, bottom: 9.76 }
          },
          grid: {
            color: gridColor,
            tickLength: 10
          },
          border: {
            color: gridColor
          },
          ticks: {
            autoSkip: false,
            padding: 0,
            callback: value => value / 1000000 + 'm'
          }
        }
      },
      plugins: {
        tooltip: {
          mode: 'index',
          intersect: false,
          cornerRadius: 3,
          titleFont: { lineHeight: 1 },
          titleSpacing: 0,
          titleMarginBottom: 5,
          bodyFont: { lineHeight: 1 },
          bodySpacing: 0,
          padding: { x: 6, y: 5 },
          caretPadding: 10,
          caretSize: 0,
          displayColors: false,
          // Like Chart.js 2, go below or above points within a tooltip's height (39px) of the top or bottom.
          // Chart.js 4 only does so within half of that, which is what returning undefined falls back to
          yAlign: ({ chart, tooltip }) => {
            const y = tooltip.dataPoints[0].element.y;
            return y < 39 ? 'top' : y > chart.height - 39 ? 'bottom' : undefined;
          },
          callbacks: {
            label: item => item.parsed.y.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' requests'
          }
        }
      }
    }
  });
};
