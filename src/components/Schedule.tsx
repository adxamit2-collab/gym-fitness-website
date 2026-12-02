import { classSchedule } from '../data/plans';

function Schedule() {
  return (
    <section id="schedule" className="tight">
      <h2>Weekly Class Schedule</h2>
      <p className="sub">All classes are included in Pro and Elite plans</p>
      <table>
        <thead>
          <tr>
            <th>Day</th>
            <th>Morning</th>
            <th>Evening</th>
          </tr>
        </thead>
        <tbody>
          {classSchedule.map((session) => (
            <tr key={session.id}>
              <td>{session.days}</td>
              {session.note ? (
                <td colSpan={2} className="note-cell">
                  {session.note}
                </td>
              ) : (
                <>
                  <td>{session.morning}</td>
                  <td>{session.evening}</td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default Schedule;
