import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

export default function LineChartCautions({ data }) {
  return (
    <div className="card p-6">
      <span className="eyebrow">14 derniers jours</span>
      <h3 className="font-display font-normal text-lg text-forest-700 mt-1 mb-4">Évolution des cautions encaissées</h3>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid stroke="#2b262010" vertical={false} />
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#726a5a' }} axisLine={{ stroke: '#e7e4de' }} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#726a5a' }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip
            contentStyle={{ background: '#faf5ea', border: '1px solid #e7e4de', borderRadius: 4, fontSize: 12 }}
            labelStyle={{ color: '#2b2620', fontWeight: 500 }}
          />
          <Line type="monotone" dataKey="encaissees" name="Cautions" stroke="#b8935a" strokeWidth={2} dot={{ r: 3, fill: '#b8935a' }} activeDot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
