import { useState } from "react";
import { useDispatch } from "react-redux";
import { addtask } from "../redux/Action";

const Addtask = () => {
    const dispatch = useDispatch();
    const [title, setTitle] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim()) {
            setIsLoading(true);
            // Simulate loading for better UX
            setTimeout(() => {
                dispatch(addtask({
                    title: title.trim(),
                    isDone: false,
                    id: Math.random()
                }));
                setTitle('');
                setIsLoading(false);
            }, 500);
        }
    };

    return (
        <div className="container py-4">
            <div className="row justify-content-center">
                <div className="col-lg-8 col-md-10">
                    <div className="glass-card p-4 card-animated">
                        <div className="text-center mb-4">
                            <h3 className="text-white mb-2">
                                <i className="fas fa-plus-circle me-2"></i>
                                Add New Task
                            </h3>
                            <p className="text-white-50">Create a new task to organize your work</p>
                        </div>

                        <form onSubmit={handleSubmit} className="row g-3">
                            <div className="col-12">
                                <div className="position-relative">
                                    <input
                                        type="text"
                                        className="form-control input-modern"
                                        placeholder="Enter your task here..."
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        required
                                        disabled={isLoading}
                                    />
                                    <div className="input-icon">
                                        <i className="fas fa-tasks"></i>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 text-center">
                                <button
                                    type="submit"
                                    className={`btn btn-modern btn-success-modern px-5 py-3 ${isLoading ? 'disabled' : ''
                                        }`}
                                    disabled={isLoading || !title.trim()}
                                >
                                    {isLoading ? (
                                        <>
                                            <span className="loading me-2"></span>
                                            Adding...
                                        </>
                                    ) : (
                                        <>
                                            <i className="fas fa-plus me-2"></i>
                                            Add Task
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>

                        {title.trim() && (
                            <div className="mt-3 text-center">
                                <small className="text-white-50">
                                    <i className="fas fa-info-circle me-1"></i>
                                    Preview: "{title}"
                                </small>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Addtask;