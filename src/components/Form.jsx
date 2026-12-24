import React, { useState } from 'react';

const Form = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');
  const [editIdx, setEditIdx] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;
    if (editIdx !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIdx] = { title, date, note };
      setTasks(updatedTasks);
      setEditIdx(null);
    } else {
      setTasks([...tasks,{ title, date, note }]);
    }
    setTitle('');
    setDate('');
    setNote('');
  };

  const handleDelete = (idx) => {
    setTasks(tasks.filter((_, i) => i !== idx));
    if (editIdx === idx) {
      setEditIdx(null);
      setTitle('');
      setDate('');
      setNote('');
    }
  };

  const handleEdit = (idx) => {
    setEditIdx(idx);
    setTitle(tasks[idx].title);
    setDate(tasks[idx].date);
    setNote(tasks[idx].note);
  };

  return (
    <>   
      <div className="container-fluid bg-light p-5 rounded border-top border-3 border-success">
        <form onSubmit={handleSubmit} className="text-center align-items-center d-flex justify-content-center flex-column m-5" id="add-task">
          <h3 className="mb-4 mahamak">{editIdx !== null ? "تعديل المهمة" : "اضــف مــهـامـــك الـيومـــية و نظِم يومــك :)"}</h3>
          <input
            type="text"
            className="form-control w-75 input-f mt-4 p-3"
            placeholder="اضف مهمتك"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <div className="datails d-flex justify-content-between w-75 mt-5">
            <input
              type="text"
              className="form-control w-75 input-f"
              placeholder="تاريخ المهمة"
              value={date}
              onChange={e => setDate(e.target.value)}
            />
            <input
              type="text"
              className="form-control w-75 input-f"
              placeholder="الملاحظات"
              value={note}
              onChange={e => setNote(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-success my-5 input-f">
            {editIdx !== null ? "حفظ التعديل" : "أضــف"}
          </button>
        </form>

        <div className="container-fluid bg-light rounded" id='tasks'>
          <h3 className="text-center mb-4 mahamak">المهام المضافة</h3>
          <div className="tasks-list">
            {tasks.map((task, idx) => (
              <div key={idx} className="item mb-3">
                <div className="task-item d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center p-3">
                  <span className="maaa flex-grow-1 text-end mb-2 mb-md-0">{task.title}</span>
                  <div className="d-flex gap-2">
                    <button className="btn btn-warning maaa-btn" onClick={() => handleEdit(idx)}>تعديل</button>
                    <button className="btn btn-danger maaa-btn" onClick={() => handleDelete(idx)}>حذف</button>
                  </div>
                </div>
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center px-3 pb-2" style={{fontSize: '0.92rem'}}>
                  <span className="maaa text-muted text-break" style={{maxWidth: '350px', textAlign: 'right'}}>{task.note}</span>
                  <span className="maaa text-muted ms-md-3 mb-1 mb-md-0" style={{whiteSpace: 'nowrap'}}>{task.date}</span>
                </div>
                <hr />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Form;