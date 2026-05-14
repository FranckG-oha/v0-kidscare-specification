import { Cloud, Sun, CloudRain, Snowflake } from 'lucide-react'
import { cn } from '@/lib/utils'

interface WeatherCardProps {
  temperature: number
  condition: string
  suggestion: string
}

const conditionIcons: Record<string, typeof Sun> = {
  'Sunny': Sun,
  'Partly Cloudy': Cloud,
  'Cloudy': Cloud,
  'Rainy': CloudRain,
  'Snowy': Snowflake,
}

export function WeatherCard({ temperature, condition, suggestion }: WeatherCardProps) {
  const Icon = conditionIcons[condition] || Cloud

  return (
    <div className="bg-secondary/50 rounded-3xl p-6 text-center">
      <Icon className="w-12 h-12 mx-auto mb-3 text-primary/60" />
      <div className="text-4xl font-bold text-foreground mb-1">
        {temperature}°F
      </div>
      <div className="text-sm text-muted-foreground mb-4">{condition}</div>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {suggestion}
      </p>
    </div>
  )
}
