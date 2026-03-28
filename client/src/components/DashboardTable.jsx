import EditComponent from "./EditComponent";

const DashboardTable = (props) => {
  const { result, handleRemove, handleUpdate } = props;
  return (
    <table className="styled-table">
      <thead>
        <tr>
          <th></th>
          <th>Name</th>
          <th>Score</th>
        </tr>
      </thead>
      <tbody>
        {result.map((res) => {
          return (
            <tr key={res.id}>
              <EditComponent
                res={res}
                handleRemove={handleRemove}
                handleUpdate={handleUpdate}
              />
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default DashboardTable;
