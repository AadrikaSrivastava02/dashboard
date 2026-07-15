interface MetricCardProps {
  label: string
  value: string
  change: string
}

function MetricCard({ label, value, change }: MetricCardProps) {
  const isPositive = change.startsWith('+')

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col gap-2">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-2xl font-bold text-gray-800">{value}</span>
      <span className={`text-sm font-medium ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
        {change} from last month
      </span>
    </div>
  )
}

export default MetricCard