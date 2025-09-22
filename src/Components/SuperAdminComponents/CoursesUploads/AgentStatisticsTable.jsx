const AgentStatisticsTable = () => {
  const agentStats = [
    { agentId: 'Agent ID 1', target: '20', achieved: '15', date: '20-september-2025', status: 'pending' },
    { agentId: 'Agent ID 2', target: '25', achieved: '22', date: '10-september-2025', status: 'approved' },
    { agentId: 'Agent ID 3', target: '15', achieved: '15', date: '2-september-2025', status: 'review' },
    { agentId: 'Agent ID 4', target: '30', achieved: '28', date: '4-september-2025', status: 'approved' },
    { agentId: 'Agent ID 5', target: '18', achieved: '10', date: '2-september-2025', status: 'approved' },
  ];

  return (
    <div className="container mt-5">
      <h2 className="mb-3 fw-bold">All Agents Statistics:</h2>
      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-light text-white">
            <tr>
              <th>Agent ID</th>
              <th>Target</th>
              <th>Achieved</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {agentStats.map((row, index) => (
              <tr key={index}>
                <td>{row.agentId}</td>
                <td>{row.target}</td>
                <td>{row.achieved}</td>
                <td>{row.date}</td>
                <td>
                    <button className='badge badge-pill btn-theme'>
                    {row.status}
                    </button>
                    
                    </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AgentStatisticsTable;