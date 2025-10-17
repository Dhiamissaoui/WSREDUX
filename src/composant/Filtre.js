import { useDispatch, useSelector } from "react-redux";
import { filtretask } from "../redux/Action";

const Filtre = () => {
    const dispatch = useDispatch();
    const currentFilter = useSelector(state => state.WordF);

    const filters = [
        { key: 'all', label: 'All Tasks', icon: 'fas fa-list', color: 'btn-modern' },
        { key: 'done', label: 'Completed', icon: 'fas fa-check-circle', color: 'btn-success-modern' },
        { key: 'notdone', label: 'Pending', icon: 'fas fa-clock', color: 'btn-warning-modern' }
    ];

    return (
        <div className="container py-4">
            <div className="row justify-content-center">
                <div className="col-lg-8 col-md-10">
                    <div className="glass-card p-4 card-animated">
                        <div className="text-center mb-3">
                            <h4 className="text-white mb-2">
                                <i className="fas fa-filter me-2"></i>
                                Filter Tasks
                            </h4>
                            <p className="text-white-50 mb-0">Choose how to view your tasks</p>
                        </div>

                        <div className="row g-3">
                            {filters.map((filter, index) => (
                                <div key={filter.key} className="col-md-4 col-12">
                                    <button
                                        onClick={() => dispatch(filtretask(filter.key))}
                                        className={`btn btn-modern w-100 py-3 ${currentFilter === filter.key
                                                ? `${filter.color} active-filter`
                                                : 'btn-dark-modern'
                                            }`}
                                        style={{ animationDelay: `${index * 0.1}s` }}
                                    >
                                        <i className={`${filter.icon} me-2`}></i>
                                        {filter.label}
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="mt-3 text-center">
                            <small className="text-white-50">
                                <i className="fas fa-info-circle me-1"></i>
                                Currently showing: <strong>{filters.find(f => f.key === currentFilter)?.label}</strong>
                            </small>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Filtre;