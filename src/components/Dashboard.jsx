import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard = ({ registrations }) => {
  // Total count
  const totalCount = registrations.length;

  // Gender-wise distribution calculate karna
  const genderDistribution = registrations.reduce((acc, curr) => {
    acc[curr.gender] = (acc[curr.gender] || 0) + 1;
    return acc;
  }, {});

  // Chart ke liye data format
  const chartData = Object.keys(genderDistribution).map(gender => ({
    name: gender,
    value: genderDistribution[gender]
  }));

  // Chart colors
  const COLORS = {
    'Male': '#0088FE',
    'Female': '#FF69B4',
    'Other': '#FFBB28'
  };

  return (
    <div className="dashboard">
      <div className="stats-container">
        {/* Total Registration Count */}
        <div className="stat-card">
          <h3>Total Registrations</h3>
          <div className="stat-value">{totalCount}</div>
        </div>

        {/* Gender-wise Count */}
        <div className="stat-card">
          <h3>Gender Distribution</h3>
          <div className="gender-stats">
            {Object.keys(genderDistribution).map(gender => (
              <div key={gender} className="gender-item">
                <span className="gender-label">{gender}:</span>
                <span className="gender-count">{genderDistribution[gender]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pie Chart - only show if data exists */}
      {chartData.length > 0 && (
        <div className="chart-container">
          <h3>Gender Distribution Chart</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Empty state message */}
      {totalCount === 0 && (
        <div className="empty-state">
          <p>No registrations yet. Start by registering a guest!</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;