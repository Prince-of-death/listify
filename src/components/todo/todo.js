import './todo.css';

function Todo({ id, title , isChecked, onCheck}) {
    return (
        <div>
            <div className="checkbox-wrapper">
                <input
                    className="inp-cbx"
                    id={id} type="checkbox"
                    checked={isChecked}
                    onChange={onCheck}
                />
                <label className="cbx" htmlFor={id}>
                    <span>
                    <svg width="12px" height="10px">
                        <use xlinkHref="#check" />
                    </svg>
                    </span>
                    <span
                        style={
                            isChecked
                                ? {"text-decoration": "line-through"}
                                : {}
                        }
                    >{title}</span>
                </label>
                <svg className="inline-svg">
                    <symbol id="check" viewBox="0 0 12 10">
                    <polyline points="1.5 6 4.5 9 10.5 1" />
                    </symbol>
                </svg>
            </div>
        </div>
    );
}

export default Todo;