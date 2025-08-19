import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface DataPoint {
  month: string;
  quizPlayed: number;
}

interface StatsChartProps {
  data: DataPoint[];
  title: string;
}

const StatsChart: React.FC<StatsChartProps> = ({ data, title }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const maxValue = Math.max(...data.map(d => d.quizPlayed));
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Set canvas dimensions
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    
    // Set chart dimensions
    const width = rect.width;
    const height = rect.height;
    const padding = 30;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const barSpacing = chartWidth / data.length;
    const barWidth = barSpacing * 0.6;
    
    // Draw gradient background
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#007BFF22');
    gradient.addColorStop(1, '#40E0D022');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // Draw chart grid
    ctx.beginPath();
    ctx.strokeStyle = '#E5E7EB33';
    
    // Draw horizontal grid lines
    for (let i = 0; i <= 5; i++) {
      const y = padding + (chartHeight * i) / 5;
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
    }
    
    ctx.stroke();
    
    // Draw bars
    data.forEach((point, index) => {
      const barHeight = (point.quizPlayed / maxValue) * chartHeight;
      const x = padding + index * barSpacing + (barSpacing - barWidth) / 2;
      const y = height - padding - barHeight;
      
      // Draw bar
      const barGradient = ctx.createLinearGradient(x, y, x, height - padding);
      barGradient.addColorStop(0, '#40E0D0');
      barGradient.addColorStop(1, '#007BFF');
      
      ctx.fillStyle = barGradient;
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barHeight, [4, 4, 0, 0]);
      ctx.fill();
      
      // Draw month label
      ctx.fillStyle = '#64748B';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(point.month, x + barWidth / 2, height - padding + 15);
    });
  }, [data, maxValue]);
  
  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <h3 className="font-bold text-gray-700 mb-4">{title}</h3>
      <div className="h-64 w-full relative">
        <canvas 
          ref={canvasRef} 
          className="w-full h-full rounded-lg"
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    </motion.div>
  );
};

export default StatsChart;
