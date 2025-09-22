const AgentCard = ({ name, id, target }) => (
  <div className="stat-card btn-theme shadow my-2">
    <div className="card-body text-center">
      <h5 className="card-title text-white fw-bold my-2">{name}</h5>
      <p className="card-text">{id}</p>
      <p className="card-text">Target: {target}</p>
    </div>
  </div>
);

const AllAgentsDetail = () => {
  const agents = [
    { name: 'Agent Bilal', id: '82374632', target: '32 / 00' },
    { name: 'Agent Ahmed', id: '28374232', target: '20 / 00' },
    { name: 'Agent AbdulRehman', id: '28342873', target: '10 / 10' },
    { name: 'Agent Fahad', id: '29384928', target: '02 / 20' },
    { name: 'Agent Umer', id: '09823483', target: '07 / 40' },
    { name: 'Agent Abuzar', id: '01932843', target: '13 / 10' },
  ];
  return (
    <div className="container-fluid mt-2">
      <div className="d-flex justify-content-center gap-2 mb-4">
        <button className="btn btn-theme shadow">Free Demo Lecture page (new tab)</button>
        <button className="btn btn-theme shadow">Home page (new tab)</button>
        <button className="btn btn-theme shadow">All agent Stats (new tab)</button>
      </div>
      <hr />
      <div className="row row-cols-1 border-unstyle row-cols-md-3 g-4 my-4">
        {agents.map((agent, index) => (
          <div className="col" key={index}>
            <AgentCard
              name={agent.name}
              id={agent.id}
              target={agent.target}
            />
          </div>
        ))}
      </div>
      <hr />
      <div className="d-flex justify-content-center align-items-center gap-2 mt-4">
        <label htmlFor="agent-id-dropdown" className="form-label mb-0">Agent ID:</label>
        <select
          id="agent-id-dropdown"
          className="form-select w-auto"
        >
          <option>Select Agent Id</option>
          <option>2384732</option>
          <option>23942398</option>
          <option>32432432</option>
          <option>43543532</option>
          <option>12312133</option>


        </select>
        <button className="btn btn-theme rounded-pill mx-2 px-3">
          Check
        </button>
      </div>
    </div>
  );
};

export default AllAgentsDetail;