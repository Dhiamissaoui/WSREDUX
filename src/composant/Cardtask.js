import { useDispatch } from "react-redux";
import { deletetask, donetask, edittask } from "../redux/Action";
import { useState } from "react";

const Cardtask = ({ el }) => {
    const dispatch = useDispatch();
    const [edit, setEdit] = useState(false);
    const [title, setTitle] = useState(el.title);
    const [isAnimating, setIsAnimating] = useState(false);

    const handleDone = () => {
        setIsAnimating(true);
        setTimeout(() => {
            dispatch(donetask(el.id));
            setIsAnimating(false);
        }, 300);
    };

    const handleDelete = () => {
        setIsAnimating(true);
        setTimeout(() => {
            dispatch(deletetask(el.id));
        }, 300);
    };

    const handleEdit = () => {
        if (edit) {
            dispatch(edittask({ title, id: el.id }));
        }
        setEdit(!edit);
    };

    return (
        <div className={`col-12 mb-3 ${isAnimating ? 'fade-out' : ''}`}>
            <div className={`glass-card p-4 card-animated ${el.isDone ? 'task-completed' : ''}`}>
                <div className="row align-items-center">
                    <div className="col-md-8">
                        {edit ? (
                            <div className="position-relative">
                                <input
                                    type="text"
                                    className="form-control input-modern"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleEdit()}
                                    autoFocus
                                />
                                <div className="input-icon">
                                    <i className="fas fa-edit"></i>
                                </div>
                            </div>
                        ) : (
                            <div className="task-content">
                                <h5 className={`text-white mb-0 ${el.isDone ? 'bouton' : ''}`}>
                                    <i className={`fas ${el.isDone ? 'fa-check-circle text-success' : 'fa-circle'} me-2`}></i>
                                    {el.title}
                                </h5>
                                {el.isDone && (
                                    <small className="text-success">
                                        <i className="fas fa-check me-1"></i>
                                        Completed
                                    </small>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="col-md-4">
                        <div className="d-flex flex-wrap gap-2 justify-content-md-end">
                            <button
                                onClick={handleDone}
                                className={`btn btn-modern btn-sm ${el.isDone ? 'btn-warning-modern' : 'btn-success-modern'
                                    }`}
                                disabled={isAnimating}
                            >
                                <i className={`fas ${el.isDone ? 'fa-undo' : 'fa-check'} me-1`}></i>
                                {el.isDone ? 'Undo' : 'Done'}
                            </button>

                            <button
                                onClick={handleEdit}
                                className={`btn btn-modern btn-sm ${edit ? 'btn-success-modern' : 'btn-warning-modern'
                                    }`}
                                disabled={isAnimating}
                            >
                                <i className={`fas ${edit ? 'fa-save' : 'fa-edit'} me-1`}></i>
                                {edit ? 'Save' : 'Edit'}
                            </button>

                            <button
                                onClick={handleDelete}
                                className="btn btn-modern btn-danger-modern btn-sm"
                                disabled={isAnimating}
                            >
                                <i className="fas fa-trash me-1"></i>
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cardtask;