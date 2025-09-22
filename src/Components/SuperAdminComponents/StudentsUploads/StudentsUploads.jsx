import AgentStatisticsTable from "../CoursesUploads/AgentStatisticsTable"
import AllAgentsDetail from "../CoursesUploads/AllAgentsDetail"
import CoursesDemoLectures from "../CoursesUploads/CoursesDemoLectures"
import AllStudentsTable from "./AllStudentsTable"

const StudentsUploads=()=>{
    return(
        <>
        <AllAgentsDetail/>
        <AgentStatisticsTable/>
        <AllStudentsTable/>
        <CoursesDemoLectures/>

        </>
    )
}
export default StudentsUploads;