import { FaPlus } from "react-icons/fa6";

const CreateProjectButton = ({ setShowForm }) => {
  return (
    <button type="button" className="btn btn-primary" onClick={() => setShowForm(true)}>
      <FaPlus />
      <span>Create Project</span>
    </button>
  );
};

export default CreateProjectButton;
