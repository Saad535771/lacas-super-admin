import { NavLink } from "react-router-dom";
import AgentStatisticsTable from "./AgentStatisticsTable";
import AllAgentsDetail from "./AllAgentsDetail";
import CoursesDemoLectures from "./CoursesDemoLectures";

function CoursesUploads(){
    return(
        <>
        <div className="container shadow p-3 my-5">
          <AllAgentsDetail/>
          <AgentStatisticsTable/>
          <CoursesDemoLectures/>
</div>
</>
)}
export default CoursesUploads;