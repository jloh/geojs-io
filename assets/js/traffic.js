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
        padding: { right: 8.52, bottom: 4.63 }
      },
      hover: {
        mode: 'index'
      },
      scales: {
        x: {
          type: 'time',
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
            autoSkipPadding: 0,
            padding: -4.63
          }
        },
        y: {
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
            autoSkipPadding: 0,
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
          callbacks: {
            label: item => item.parsed.y.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' requests'
          }
        }
      }
    }
  });
};
