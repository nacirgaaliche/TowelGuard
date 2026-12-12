import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const COLORS = {
  'Encaissées': '#b8935a',
  'Remboursées': '#2b2620',
  'Confisquées': '#a39c8c',
}

export default function PieChartStatuts({ data }) {
  const total = data.reduce((sum, d) => sum + d.value, 0)

  return (
    <div className="card p-6">
      <span className="eyebrow">Répartition</span>
      <h3 className="font-display font-normal text-lg text-forest-700 mt-1 mb-4">Statut des cautions</h3>
      {total === 0 ? (
        <p className="text-sm text-ink/40 py-16 text-center">Pas encore de données.</p>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={COLORS[entry.name]} stroke="#faf5ea" strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ background: '#faf5ea', border: '1px solid #e7e4de', borderRadius: 4, fontSize: 12 }} />
            <Legend
              iconType="circle"
              iconSize={8}
              formatter={(value) => <span className="text-xs text-ink/60">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
