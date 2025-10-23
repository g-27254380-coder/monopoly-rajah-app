const ctx = document.getElementById('rajahMonopoli').getContext('2d');

const chart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Kuantiti 1', 'Kuantiti 2', 'Kuantiti 3', 'Kuantiti 4'],
    datasets: [
      {
        label: 'MR (Hasil Sempingan)',
        data: [100, 80, 60, 40],
        borderColor: 'red',
        fill: false
      },
      {
        label: 'MC (Kos Sempingan)',
        data: [30, 50, 70, 90],
        borderColor: 'blue',
        fill: false
      },
      {
        label: 'AR (Hasil Purata)',
        data: [100, 90, 80, 70],
        borderColor: 'green',
        fill: false
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Rajah Monopoli'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Harga / Kos'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Kuantiti'
        }
      }
    }
  }
});
