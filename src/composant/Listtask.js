import { useSelector } from "react-redux";
import Cardtask from "./Cardtask";
import Addtask from "./Addtask";
import Filtre from "./Filtre";

const Listtask = () => {
    const tasks = useSelector(state => state.tasks);
    const WordF = useSelector(state => state.WordF);

    const getFilteredTasks = () => {
        switch (WordF) {
            case 'done':
                return tasks.filter(el => el.isDone === true);
            case 'notdone':
                return tasks.filter(el => el.isDone === false);
            default:
                return tasks;
        }
    };

    const filteredTasks = getFilteredTasks();
    const completedCount = tasks.filter(task => task.isDone).length;
    const pendingCount = tasks.filter(task => !task.isDone).length;

    return (
        <div className="animated-bg min-vh-100">
            {/* Header Section */}
            <div className="container py-4">
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        <div className="glass-card p-4 card-animated text-center">
                            <h2 className="text-white mb-3">
                                <i className="fas fa-tasks me-2"></i>
                                Task Management Dashboard
                            </h2>
                            <div className="row g-3">
                                <div className="col-md-4">
                                    <div className="glass-card p-3">
                                        <h4 className="text-white mb-1">{tasks.length}</h4>
                                        <small className="text-white-50">Total Tasks</small>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="glass-card p-3">
                                        <h4 className="text-success mb-1">{completedCount}</h4>
                                        <small className="text-white-50">Completed</small>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="glass-card p-3">
                                        <h4 className="text-warning mb-1">{pendingCount}</h4>
                                        <small className="text-white-50">Pending</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filter Section */}
            <Filtre />

            {/* Tasks Section */}
            <div className="container pb-5">
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        {filteredTasks.length > 0 ? (
                            <div className="row">
                                {filteredTasks.map((el, index) => (
                                    <Cardtask
                                        key={el.id}
                                        el={el}
                                        style={{ animationDelay: `${index * 0.1}s` }}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-5">
                                <div className="glass-card p-5">
                                    <i className="fas fa-inbox fa-4x text-white-50 mb-4"></i>
                                    <h4 className="text-white mb-3">
                                        {WordF === 'done' ? 'No Completed Tasks' :
                                            WordF === 'notdone' ? 'No Pending Tasks' :
                                                'No Tasks Yet'}
                                    </h4>
                                    <p className="text-white-50 mb-4">
                                        {WordF === 'all' ?
                                            'Start by adding your first task below!' :
                                            'Try changing the filter to see other tasks.'}
                                    </p>
                                    {WordF === 'all' && (
                                        <div className="bounce">
                                            <i className="fas fa-arrow-down fa-2x text-white-50"></i>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Add Task Section */}
            <Addtask />
        </div>
    );
};

export default Listtask;