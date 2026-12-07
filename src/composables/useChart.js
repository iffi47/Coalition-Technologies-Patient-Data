import { onMounted, onBeforeUnmount, watch } from 'vue'
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
} from 'chart.js'
Chart.register(
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
)
export function useChart(canvas, series) {
  let chart
  let disposed = false
  const css = (name) =>
    getComputedStyle(document.documentElement)
      .getPropertyValue('--ds-color-' + name)
      .trim()
  const datasets = () =>
    ['systolic', 'diastolic'].map((key) => ({
      label: key === 'systolic' ? 'Systolic' : 'Diastolic',
      data: series.value[key],
      borderColor: css(key),
      backgroundColor: css(key + '-point'),
      pointBackgroundColor: css(key + '-point'),
      pointBorderWidth: 0,
      pointRadius: 6,
      borderWidth: 2,
      tension: 0.4,
    }))
  onMounted(async () => {
    await document.fonts.ready
    if (disposed) return
    chart = new Chart(canvas.value, {
      type: 'line',
      data: { labels: series.value.labels, datasets: datasets() },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: { legend: { display: false }, tooltip: { enabled: true } },
        scales: {
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: {
              color: css('muted'),
              font: { family: 'Manrope Variable', size: 12 },
              maxRotation: 0,
            },
          },
          y: {
            suggestedMin: 60,
            suggestedMax: 180,
            ticks: {
              stepSize: 20,
              color: css('muted'),
              font: { family: 'Manrope Variable', size: 12 },
            },
            border: { display: false },
            grid: { color: css('grid'), lineWidth: 0.5 },
          },
        },
      },
    })
  })
  watch(
    series,
    () => {
      if (chart) {
        chart.data = { labels: series.value.labels, datasets: datasets() }
        chart.update()
      }
    },
    { deep: true },
  )
  onBeforeUnmount(() => {
    disposed = true
    chart?.destroy()
  })
}
