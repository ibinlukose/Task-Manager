import React, { useEffect, useState } from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import axiosInstance from '../api/axiosinstace';

ChartJS.register(ArcElement, Tooltip, Legend);

function Chart() {
  const [label, setLabel] = useState([])
  const [value, setValue] = useState([])

  const colorPallete = ['red', 'yellow', 'green']
  const backgroundColor = label.map((val, index) => colorPallete[index % colorPallete.length])

  const data = {
    labels: label,
    datasets: [
      {
        label: 'Task count',
        data: value,
        backgroundColor
      }
    ]
  }

  useEffect(() => {
    getAllTasks()
  }, [])

  const getAllTasks = async () => {
    const result = await axiosInstance.get('/tasks')
    const output = {}
    result.data.forEach(item => {
      const currentPriority = item.priority
      if (currentPriority in output) {
        output[currentPriority] += 1
      } else {
        output[currentPriority] = 1
      }
    })
    setLabel(Object.keys(output))
    setValue(Object.values(output))
  }

  return (
    <>
    <div style={{ width: '300px' }} className='mx-auto my-5 text-center'>
      <Pie data={data} />
    </div>
    <p className="mt-4 ms-3 text-black">
  This pie chart illustrates the distribution of your tasks across High, Medium, and Low priority categories. 
  It gives you a clear snapshot of your current workload so you can manage urgent deadlines effectively.
</p>
    </>
  )
}

export default Chart